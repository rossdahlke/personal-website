import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import Link from 'next/link';

export const metadata = {
  title: 'Resources',
  description: 'Tutorials and guides for researchers and students.',
  alternates: {
    canonical: '/resources',
  },
}

async function getResources() {
  const resourcesDirectory = path.join(process.cwd(), 'content', 'resources');
  const filenames = fs.readdirSync(resourcesDirectory);

  const resources = filenames.map(filename => {
    const filePath = path.join(resourcesDirectory, filename);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data } = matter(fileContents);
    return {
      ...data,
      slug: filename.replace('.md', '')
    };
  });

  return resources.sort((a: any, b: any) => {
    if (a.date < b.date) return 1;
    if (a.date > b.date) return -1;
    return 0;
  });
}

export default async function ResourcesPage() {
  const resources = await getResources();

  return (
    <div className="section">
      <div className="max-w-3xl mx-auto">
        <h1 className="mb-8 text-4xl">Resources</h1>
        <ul className="space-y-8">
          {resources.map((resource: any) => (
            <li key={resource.slug}>
              <h2 className="mb-1 text-xl leading-snug">
                <Link href={resource.link || `/resources/${resource.slug}`}>{resource.title}</Link>
              </h2>
              <p className="mb-1">{resource.description}</p>
              <time className="font-sans text-sm text-[var(--muted)]">
                {new Date(resource.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}
              </time>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
