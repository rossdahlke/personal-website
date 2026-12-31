import Link from 'next/link'

export const metadata = {
  title: 'Teaching',
  description: 'Courses at the University of Wisconsin–Madison.',
  alternates: {
    canonical: '/teaching',
  },
}

const courses = [
  {
    title: 'J677: Concepts and Tools for Data Analysis and Visualization',
    description: 'Like no other time, our world is recorded in digital formats through social networks, online news platforms, mobile devices, and more. This constant flow of information has given rise to new possibilities for understanding social phenomena, communicating insights, and driving data-informed decisions in fields like journalism, strategic communication, and beyond.',
    semesters: [
      { label: 'Spring 2026', slug: 'j677-spring-2026' },
      { label: 'Fall 2025', slug: 'j677-fall-2025' },
      { label: 'Spring 2025', slug: 'j677-spring-2025' },
    ],
  },
  {
    title: 'J818: Computational Approaches to Communication Research',
    description: 'This graduate seminar provides students with a toolkit for causal/statistical inference with observational data. Moving beyond simple correlations and basic regression, the course explores methods designed to mitigate bias and strengthen estimates from non-experimental data, including Interrupted Time Series, Synthetic Controls, Matching, Weighting, and Machine Learning approaches like Double Machine Learning and Causal Forests.',
    semesters: [{ label: 'Fall 2025', slug: 'j818-fall-2025' }],
  },
]

export default function Teaching() {
  return (
    <div className="section">
      <div className="max-w-3xl mx-auto">
        <h1 className="mb-5 text-4xl">Teaching</h1>
        <p className="mb-10">
          Courses at the University of Wisconsin–Madison School of Journalism and Mass Communication.
        </p>
        {courses.map((course) => (
          <section key={course.title} className="card mb-6">
            <h2 className="mb-2 text-xl leading-snug">{course.title}</h2>
            <p className="mb-4 text-base">{course.description}</p>
            <p className="font-sans text-base">
              Syllabi:{' '}
              {course.semesters.map((semester, index) => (
                <span key={semester.slug}>
                  {index > 0 && ', '}
                  <Link href={`/teaching/${semester.slug}`}>{semester.label}</Link>
                </span>
              ))}
            </p>
          </section>
        ))}
      </div>
    </div>
  )
}
