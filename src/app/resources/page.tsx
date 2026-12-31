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
        <ul>
          {resources.map((resource: any) => (
            <li key={resource.slug} className="grid sm:grid-cols-[7rem,1fr] gap-x-4 border-t border-[var(--border-color)] py-4">
              <time dateTime={resource.date} className="text-sm leading-6 text-[var(--muted)]">{resource.date}</time>
              <div>
              <h2 className="mb-1 text-base font-semibold leading-6">
                <Link href={resource.link || `/resources/${resource.slug}`}>{resource.title}</Link>
              </h2>
              <p className="mb-0 text-base">{resource.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
