import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: {
    absolute: 'Ross Dahlke | AI, Prediction Markets and Misinformation Researcher, UW–Madison',
  },
  alternates: {
    canonical: '/',
  },
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Ross Dahlke',
  url: 'https://rossdahlke.com',
  image: 'https://rossdahlke.com/images/_MG_2663.jpeg',
  jobTitle: 'Assistant Professor',
  email: 'ross.dahlke@wisc.edu',
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'University of Wisconsin–Madison School of Journalism and Mass Communication',
  },
  sameAs: [
    'https://github.com/rossdahlke',
    'https://scholar.google.com/citations?user=y2g0vNwAAAAJ',
    'https://x.com/ross_dahlke',
    'https://bsky.app/profile/did:plc:tpjypws5r3t3xvjqswqnxnf6',
  ],
  knowsAbout: [
    'Political prediction markets',
    'Political information exposure and effects',
    'Political communication in private messaging',
  ],
}

export default function Home() {
  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <div className="flex-1 grid md:grid-cols-[1fr,2.4fr] gap-8 md:gap-14 py-6 md:py-14">
        <div className="order-2 md:order-1 space-y-4 md:space-y-6">
          <div className="relative aspect-[4/5]">
              <Image
                src="/images/_MG_2663.jpeg"
                alt="Ross Dahlke"
                fill
                className="object-cover"
                priority
              />
            </div>
          
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <a 
              href="https://github.com/rossdahlke" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-sans text-base"
            >
              GitHub
            </a>
            <a 
              href="https://x.com/ross_dahlke" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-sans text-base"
            >
              X
            </a>
            <a 
              href="https://bsky.app/profile/did:plc:tpjypws5r3t3xvjqswqnxnf6" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-sans text-base"
            >
              Bluesky
            </a>
            <a 
              href="https://scholar.google.com/citations?user=y2g0vNwAAAAJ" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-sans text-base"
            >
              Google Scholar
            </a>
          </div>
        </div>
        
        <div className="order-1 md:order-2 space-y-6 md:space-y-8">
          <div className="space-y-3 md:space-y-4">
            <h1 className="text-4xl md:text-5xl mb-3">Ross Dahlke</h1>
            <div className="space-y-2">
              <h2 className="text-[var(--muted)] font-sans text-xl font-normal mb-2">
                Assistant Professor
              </h2>
              <p className="font-sans text-[var(--muted)] text-base">
                University of Wisconsin–Madison
                <br />
                School of Journalism and Mass Communication
                <br />
                Affiliate, Elections Research Center
                <br />
                Affiliate, Data Science Institute
                <br />
                Affiliate, RISE-AI (Wisconsin Research, Innovation and Scholarly Excellence–Artificial Intelligence)
              </p>
            </div>
          </div>
          
          <div className="space-y-4 md:space-y-6">
            <div>
              <p className="text-base md:text-lg leading-relaxed mb-0">
                I am an assistant professor at the University of Wisconsin–Madison School of Journalism and Mass Communication, where I direct the <Link href="/code-lab">CODE Lab</Link>. I use large-scale digital trace data to examine what news and information people encounter on the open web, in private messages, and through AI assistants such as ChatGPT, and how that exposure affects their beliefs and behavior. I also study how prediction markets respond to news, polls, and misleading claims, how odds can be manipulated, and how media coverage of those odds shapes public expectations.
              </p>
              <p className="text-base md:text-lg leading-relaxed mt-4 mb-0">
                My research has been published in journals and venues including the <em>Proceedings of the National Academy of Sciences</em> (PNAS), <em>Nature Human Behaviour</em>, <em>Journal of Computer-Mediated Communication</em>, <em>Proceedings of the ACM on Human-Computer Interaction</em> (CSCW), and <em>Proceedings of the CHI Conference on Human Factors in Computing Systems</em>. My work has been covered by <em>The New York Times</em>, <em>The Washington Post</em>, and CNBC. I received my PhD from Stanford University, where I was a Knight-Hennessy Scholar and Stanford Data Science Scholar.
              </p>
            </div>
            
            <div>
              <p className="text-base md:text-lg leading-relaxed mb-0">
                Prior to my PhD, I was a data scientist at a digital marketing and measurement firm where I developed and deployed Bayesian machine learning models, conducted large-scale A/B testing, and worked with client teams to optimize digital marketing budgets for Fortune 500 companies such as Coach Bags, Calvin Klein, and Facebook Marketplace. I have also consulted on over 100 political campaigns on data analysis. While in high school, I started a cheese distribution business that grossed over $5M in sales. I graduated from UW–Madison with Comprehensive Honors and a double major in journalism and political science. I received the Theodore Herfurth Award as UW–Madison’s top graduating male undergraduate.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
