import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { abstracts } from '@/data/abstracts'
import type { Publication } from '@/data/publications'
import { allPapers, authorList, boldAuthorName, doiOf, paperSlug, plainAuthors } from '@/lib/papers'

const siteUrl = 'https://rossdahlke.com'

// Unknown slugs return a 404 status instead of a 200 error page.
export const dynamicParams = false

export function generateStaticParams() {
  return allPapers.map((paper) => ({ slug: paperSlug(paper) }))
}

const findPaper = (slug: string) => allPapers.find((paper) => paperSlug(paper) === slug)

// Google Scholar reads these tags to identify the paper.
function citationTags(paper: Publication) {
  const [, volume, issue] = paper.volume?.match(/^(\d+)(?:\((.+)\))?$/) ?? []
  const [firstPage, lastPage] = paper.pages?.replace('Article ', '').split('-') ?? []
  const venue = paper.journal.includes('Conference')
    ? 'citation_conference_title'
    : paper.journal === 'Social Science Research Council'
      ? 'citation_technical_report_institution'
      : 'citation_journal_title'
  const tags: Record<string, string | string[] | undefined> = {
    citation_title: paper.title,
    citation_author: authorList(paper),
    citation_publication_date: String(paper.year),
    [venue]: paper.journal,
    citation_volume: volume,
    citation_issue: issue,
    citation_firstpage: firstPage,
    citation_lastpage: lastPage,
    citation_doi: doiOf(paper),
    citation_pdf_url: `${siteUrl}${paper.pdf}`,
  }
  return Object.fromEntries(Object.entries(tags).filter(([, value]) => value)) as Record<string, string | string[]>
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const paper = findPaper(params.slug)
  if (!paper) return { title: 'Paper Not Found' }
  const abstract = abstracts[params.slug].replace(/\s+/g, ' ')
  return {
    title: paper.title,
    description: `${abstract.slice(0, 155).replace(/\s+\S*$/, '')}…`,
    alternates: {
      canonical: `/papers/${params.slug}`,
    },
    other: citationTags(paper),
  }
}

const h2 = 'text-2xl font-semibold mb-4'
const link = 'text-[var(--link)] hover:text-[var(--link-hover)]'
const button = 'inline-block px-6 py-3 rounded-lg font-medium text-sm'

export default function PaperPage({ params }: { params: { slug: string } }) {
  const paper = findPaper(params.slug)

  if (!paper) {
    notFound()
  }

  const isReport = params.slug === 'lukito-2023-digital-media-data'

  return (
    <article className="section">
      <div className="max-w-3xl mx-auto">
        <Link href="/research" className={`inline-block mb-8 text-sm ${link}`}>
          <span aria-hidden="true">{'<-'}</span> Back to Research
        </Link>

        <header className="mb-12">
          <h1 className="mb-6 text-3xl md:text-4xl font-bold leading-tight">{paper.title}</h1>
          <p className="mb-2 text-base text-[var(--muted)] leading-relaxed">
            <span dangerouslySetInnerHTML={{ __html: boldAuthorName(paper.authors, paper.isCoFirstAuthored) }} />
          </p>
          <p className="mb-2 text-base text-[var(--muted)]">
            <span className="italic text-[var(--text)]">{paper.journal}</span>, {paper.year}
          </p>
          {paper.isCoFirstAuthored && <p className="mb-2 text-sm text-[var(--muted)] italic">* Co-first authors</p>}
          {paper.award && <p className="mb-2 text-sm font-medium text-[var(--muted)]">{paper.award}</p>}
          <div className="flex flex-wrap gap-3 mt-6">
            <a href={paper.pdf} className={`${button} bg-[var(--link)] text-white hover:opacity-90`}>PDF</a>
            {paper.doi && (
              <a href={paper.doi} target="_blank" rel="noopener noreferrer" className={`${button} border border-[var(--border-color)] ${link}`}>
                Read article <span aria-hidden="true">{'->'}</span>
              </a>
            )}
            {paper.supplement && (
              <a href={paper.supplement} className={`${button} border border-[var(--border-color)] ${link}`}>Supplement</a>
            )}
          </div>
        </header>

        <section className="mb-12">
          <h2 className={h2}>{isReport ? 'Executive Summary' : 'Abstract'}</h2>
          {abstracts[params.slug].split(/\n+/).map((paragraph) => (
            <p key={paragraph} className="text-base md:text-lg leading-relaxed">{paragraph}</p>
          ))}
        </section>

        <section className="mb-12">
          <h2 className={h2}>Citation</h2>
          <p className="text-base leading-relaxed break-words">
            {plainAuthors(paper)} ({paper.year}). {paper.title}
            {/[?!.]$/.test(paper.title) ? ' ' : '. '}
            <em>{paper.journal}</em>
            {paper.volume && `, ${paper.volume}`}
            {paper.pages && `, ${paper.pages.replace('-', '–')}`}.
            {paper.doi && ` ${doiOf(paper) ? `https://doi.org/${doiOf(paper)}` : paper.doi}`}
          </p>
        </section>

        {paper.mediaCoverage && (
          <section>
            <h2 className={h2}>Media Coverage</h2>
            <ul className="list-disc pl-6 space-y-2 text-base">
              {paper.mediaCoverage.map((coverage) => (
                <li key={coverage.url}>
                  <a href={coverage.url} target="_blank" rel="noopener noreferrer" className={link}>{coverage.outlet}</a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  )
}
