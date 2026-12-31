import { publications, preprints, Publication } from '@/data/publications'
import { abstracts } from '@/data/abstracts'

// The page for /papers/x.pdf is /papers/x, so the page and the PDF share a folder.
export const paperSlug = (pub: Publication) =>
  pub.pdf?.replace(/^\/papers\//, '').replace(/\.pdf$/, '')

// Papers get a page once they have a PDF and an abstract in src/data/abstracts.ts.
export const allPapers = [...publications, ...preprints].filter((pub) => abstracts[paperSlug(pub) ?? ''])

export const boldAuthorName = (authors: string, isCoFirstAuthored: boolean = false) => {
  let result = authors

  if (isCoFirstAuthored && !authors.includes('*')) {
    // Add asterisks to co-first authors (Moore and Dahlke)
    result = result.replace(/Moore, R\.( C\.)?/g, (match) => `${match}*`)
  }

  // Bold Dahlke's name (with or without existing asterisk)
  result = result.replace(/Dahlke\*?, R\./g, (match) => {
    if (isCoFirstAuthored && !match.includes('*')) {
      return `<strong>Dahlke, R.*</strong>`
    }
    return `<strong>${match}</strong>`
  })

  // Clean up trailing comma if name is at the end
  return result.replace(/,\s*$/g, '')
}

export const plainAuthors = (pub: Publication) => pub.authors.replace(/\*/g, '')

// "Kim, Y. M., Dahlke, R., & Song, H." becomes ["Kim, Y. M.", "Dahlke, R.", "Song, H."]
export const authorList = (pub: Publication) =>
  plainAuthors(pub)
    .replace('& ', '')
    .split(/(?<=\.), (?=[^,]+, )/)

export const doiOf = (pub: Publication) => pub.doi?.match(/doi\.org\/(.+)$/)?.[1]
