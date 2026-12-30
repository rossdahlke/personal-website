import Link from 'next/link'

const pdf = '/codelab/polymarket-users-2026.pdf'

export const metadata = {
  title: 'Who Uses Polymarket? Results from a National Survey',
  description:
    'About one in six U.S. adults (15.7%) say they use Polymarket. A May 2026 survey from the CODE Lab at UW–Madison breaks down reported use by age, party, race, income, education and gender.',
  alternates: {
    canonical: '/code-lab/reports/who-uses-polymarket',
  },
}

const groups: { name: string; rows: [string, string][] }[] = [
  { name: 'Age', rows: [['18–29', '23.0%'], ['30–49', '23.5%'], ['50–64', '6.5%'], ['65 or older', '7.0%']] },
  { name: 'Party', rows: [['Democrats', '16.8%'], ['Independents', '10.8%'], ['Republicans', '18.0%']] },
  { name: 'Race and ethnicity', rows: [['Black', '30.4%'], ['Hispanic', '20.1%'], ['White', '11.4%'], ['Other', '15.9%']] },
  { name: 'Household income', rows: [['Under $50,000', '19.9%'], ['$150,000 or more', '9.4%']] },
  { name: 'Education', rows: [['High school or less', '19.6%'], ['Four-year or postgraduate degree', '12.8%']] },
  { name: 'Gender', rows: [['Men', '17.7%'], ['Women', '14.2%']] },
]

const h2 = 'text-2xl font-semibold mb-4'
const p = 'text-base md:text-lg leading-relaxed'

export default function WhoUsesPolymarket() {
  return (
    <article className="pb-24 max-w-3xl mx-auto animate-fade-in">
      <Link href="/code-lab#publications" className="inline-block mb-8 text-sm text-[var(--link)] hover:text-[var(--link-hover)]">
        Back to CODE Lab
      </Link>

      <header className="mb-12">
        <p className="font-mono text-[var(--link)] uppercase tracking-[0.2em] text-sm mb-4">CODE Lab Report</p>
        <h1 className="mb-6 text-3xl md:text-4xl font-bold tracking-tight leading-tight">Who Uses Polymarket?</h1>
        <p className="text-base text-[var(--muted)] mb-6">Yingqi (Vicky) Huang and Ross Dahlke · August 2026</p>
        <a href={pdf} className="inline-block px-6 py-3 bg-[var(--link)] text-white rounded-xl hover:opacity-90 font-medium text-sm">
          Read the full report (PDF)
        </a>
      </header>

      <section className="mb-12">
        <p className={p}>
          About one in six U.S. adults (15.7%) say they use Polymarket, the online prediction market. About one in nine (11.2%) say they use Polymarket a moderate amount or more. Adults under 50 report far more use than older adults.
        </p>
        <p className={p}>
          The estimates come from a national survey of 1,000 U.S. adults fielded by Verasight from May 13 to 18, 2026. Respondents were asked, “To what extent do you use Polymarket (the online prediction market platform)?”
        </p>
      </section>

      <section className="mb-12">
        <h2 className={h2}>Who reports using Polymarket</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-base">
            <caption className="text-left text-sm text-[var(--muted)] mb-4">
              Share of each group reporting any Polymarket use. Percentages are survey-weighted.
            </caption>
            {groups.map((group) => (
              <tbody key={group.name}>
                <tr>
                  <th colSpan={2} scope="colgroup" className="text-left font-semibold pt-4 pb-1">{group.name}</th>
                </tr>
                {group.rows.map(([label, value]) => (
                  <tr key={label} className="border-b border-[var(--border-color)]">
                    <th scope="row" className="text-left font-normal text-[var(--muted)] py-2">{label}</th>
                    <td className="text-right font-mono py-2">{value}</td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
        <p className={`${p} mt-6`}>
          Polymarket users do not fit a single demographic profile. An exploratory analysis grouped users into two broad, overlapping profiles. One profile was more male, college-educated and middle-income. The other profile was more female, less formally educated and lower-income.
        </p>
      </section>

      <section className="mb-12">
        <h2 className={h2}>How users and nonusers differ on politics</h2>
        <p className={p}>
          Users were less likely than nonusers to identify Congress as the branch of government that controls federal spending (49.0% compared with 82.5%). Users were also more willing to endorse breaking political rules, to agree that the country cannot afford political debate and diversity, and to support limiting extreme online political speech.
        </p>
        <p className={p}>
          We did not find statistically significant differences between users and nonusers on political violence or on working across party lines.
        </p>
      </section>

      <section className="mb-12">
        <h2 className={h2}>What the survey cannot show</h2>
        <ul className="list-disc pl-6 space-y-2 text-base md:text-lg leading-relaxed">
          <li>Use is self-reported. We cannot verify whether respondents held an account or placed a bet.</li>
          <li>Some respondents may have answered without paying attention. Inattention could raise the estimate of Polymarket use and widen the gap on the civics question.</li>
          <li>Only 145 respondents reported any use, so comparisons among users are uncertain.</li>
          <li>The survey was fielded once. The results do not show that using Polymarket changes political attitudes.</li>
          <li>One civics question does not measure overall political knowledge.</li>
        </ul>
      </section>

      <section>
        <h2 className={h2}>Read and cite the report</h2>
        <p className={p}>
          The <a href={pdf} className="text-[var(--link)] hover:text-[var(--link-hover)]">full report (PDF)</a> has the figures, measures and statistical models.
        </p>
        <p className="text-base leading-relaxed">
          Huang, Y., &amp; Dahlke, R. (2026). <em>Who reports using Polymarket? A demographic, attitudinal, and political analysis</em>. CODE Lab, University of Wisconsin–Madison.
        </p>
      </section>
    </article>
  )
}
