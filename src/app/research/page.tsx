import Link from 'next/link'
import { publications, preprints, Publication } from '@/data/publications'
import { boldAuthorName, paperSlug } from '@/lib/papers'

export const metadata = {
  title: 'Research',
  description: 'Political prediction markets and political information exposure and effects online and in private messaging.',
  alternates: {
    canonical: '/research',
  },
}

export default async function Research() {
  const renderPublication = (pub: Publication, index: number, total: number) => (
    <article key={index} className="grid grid-cols-[2rem,1fr] gap-x-2">
      <span className="text-base leading-6 text-[var(--muted)]">{total - index}</span>
      <div className="space-y-1">
        <h2 className="mb-0 text-base font-semibold leading-6">
          {paperSlug(pub) ? (
            <Link href={`/papers/${paperSlug(pub)}`} className="hover:text-[var(--link)]">
              {pub.title}
            </Link>
          ) : (
            pub.title
          )}
        </h2>
        <p className="mb-0 text-sm text-[var(--muted)] leading-relaxed">
          <span dangerouslySetInnerHTML={{ __html: boldAuthorName(pub.authors, pub.isCoFirstAuthored) }} />
          {' '}({pub.year}). <span className="italic text-[var(--text)]">{pub.journal}</span>
          {pub.volume && `, ${pub.volume}`}
          {pub.pages && `, ${pub.pages}`}.
        </p>
        <div className="flex flex-col">
          {pub.isCoFirstAuthored && (
            <p className="text-sm text-[var(--muted)] italic pb-0.5">* Co-first authors</p>
          )}
          {pub.award && (
            <p className="text-sm text-[var(--muted)] pb-0.5">
              <span className="font-medium">{pub.award}</span>
            </p>
          )}
          {(pub.pdf || pub.doi) && (
            <div className="flex flex-wrap items-center gap-x-4">
              {pub.pdf && (
                <a
                  href={pub.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm"
                >
                  PDF
                </a>
              )}
              {pub.supplement && (
                <a
                  href={pub.supplement}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm"
                >
                  Supplement
                </a>
              )}
              {pub.doi && (
                <a
                  href={pub.doi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm"
                >
                  Read article <span aria-hidden="true">{'->'}</span>
                </a>
              )}
            </div>
          )}
          {pub.mediaCoverage && pub.mediaCoverage.length > 0 && (
            <div className="pt-2">
              <span className="font-sans text-sm text-[var(--muted)]">Media coverage: </span>
              <span className="font-sans text-sm">
                {pub.mediaCoverage.map((coverage, idx) => (
                  <span key={idx}>
                    <a
                      href={coverage.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--link)] hover:text-[var(--link-hover)]"
                    >
                      {coverage.outlet}
                    </a>
                    {idx < pub.mediaCoverage!.length - 1 && ' · '}
                  </span>
                ))}
              </span>
            </div>
          )}
        </div>
      </div>
    </article>
  );

  return (
    <div className="section">
      <div className="max-w-3xl mx-auto">
        <header className="mb-12">
          <h1 className="mb-5 text-4xl">Research</h1>
          <p className="mb-3">
            I study political prediction markets and political information exposure and effects, online and in private messaging.
          </p>
          <a
            href="/cv"
            className="font-sans text-base"
          >
            View full CV <span aria-hidden="true">{'->'}</span>
          </a>
        </header>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-8">Published Research</h2>
          <div className="space-y-8">
            {publications.map((pub, index) => renderPublication(pub, index, publications.length))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-8">Preprints & Non-Peer Reviewed</h2>
          <div className="space-y-8">
            {preprints.map((pub, index) => renderPublication(pub, index, preprints.length))}
          </div>
        </section>
      </div>
    </div>
  )
}
