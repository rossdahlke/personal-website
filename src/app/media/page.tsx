import { media } from '@/data/media'

export const metadata = {
  title: 'Media',
  description: 'Media coverage and press mentions.',
  alternates: {
    canonical: '/media',
  },
}

export default function Media() {
  const sorted = [...media].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div className="section">
      <div className="max-w-3xl mx-auto">
        <h1 className="mb-5 text-4xl">Media</h1>
        <p className="mb-10">
          I talk with journalists and give talks about AI and elections, prediction markets such as Polymarket and Kalshi, misinformation, and smartphones and well-being. For interviews or talks, email me at{' '}
          <a href="mailto:ross.dahlke@wisc.edu">ross.dahlke@wisc.edu</a>.
        </p>

        <ul>
          {sorted.map((item) => (
            <li key={item.url} className="grid sm:grid-cols-[7rem,1fr] gap-x-4 border-t border-[var(--border-color)] py-3">
              <time dateTime={item.date} className="text-sm leading-6 text-[var(--muted)]">{item.date}</time>
              <div>
                <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a>
                <div className="text-sm text-[var(--muted)]">{item.outlet}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
