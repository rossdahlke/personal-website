import fs from 'fs'
import path from 'path'
import type { MetadataRoute } from 'next'
import { courseData } from '@/data/courses'
import { allPapers, paperSlug } from '@/lib/papers'
import { pastTalks, upcomingTalks } from '@/data/lab'

const siteUrl = 'https://rossdahlke.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '',
    '/cv',
    '/research',
    '/teaching',
    '/media',
    '/resources',
    '/code-lab',
    '/code-lab/reports/who-uses-polymarket',
  ].map((route) => ({
    url: `${siteUrl}${route}`,
  }))

  const courses = Object.keys(courseData).map((slug) => ({
    url: `${siteUrl}/teaching/${slug}`,
  }))

  const talks = [...upcomingTalks, ...pastTalks].map((talk) => ({
    url: `${siteUrl}/code-lab/talks/${talk.slug}`,
  }))

  const papers = allPapers.map((paper) => ({
    url: `${siteUrl}/papers/${paperSlug(paper)}`,
  }))

  const resourceDir = path.join(process.cwd(), 'content/resources')
  const resources = fs
    .readdirSync(resourceDir)
    .filter((filename) => filename.endsWith('.md'))
    .map((filename) => ({
      url: `${siteUrl}/resources/${filename.replace(/\.md$/, '')}`,
    }))

  return [...pages, ...papers, ...courses, ...talks, ...resources]
}
