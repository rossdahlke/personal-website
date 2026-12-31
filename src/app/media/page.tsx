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
  const years = Array.from(new Set(sorted.map((item) => item.date.slice(0, 4))))

  return (
    <div className="section">
      <div className="max-w-3xl mx-auto">
        <h1 className="mb-5 text-4xl">Media</h1>
        <p className="mb-10">
          I talk with journalists and give talks about AI and elections, prediction markets such as Polymarket and Kalshi, misinformation, and smartphones and well-being. For interviews or talks, email me at{' '}
          <a href="mailto:ross.dahlke@wisc.edu">ross.dahlke@wisc.edu</a>.
        </p>

        {years.map((year) => (
          <section key={year} className="mb-10">
            <h2 className="mb-4 text-xl">{year}</h2>
            <ul className="space-y-4">
              {sorted.filter((item) => item.date.startsWith(year)).map((item) => (
                <li key={item.url} className="text-lg leading-snug">
                  <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a>
                  <div className="mt-1 font-sans text-sm text-[var(--muted)]">
                    {item.outlet},{' '}
                    <time dateTime={item.date}>
                      {new Date(item.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
                    </time>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
