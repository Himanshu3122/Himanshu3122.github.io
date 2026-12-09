import { useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { profile } from '../data/profile'
import { publications } from '../data/publications'
import { underReviewPublications } from '../data/underReview'
import { newsData } from '../data/news'

import Meta from '../components/Meta'
import Paper, { paperProps } from '../components/Paper'
import ErrorBoundary from '../components/ErrorBoundary'
/* Three.js scene: client-only, and kept out of the initial bundle */
const ComputeGridScene = dynamic(() => import('../components/ComputeGridScene'), {
  ssr: false,
  loading: () => <div className="mt-10 h-[280px] sm:h-[360px] lg:h-[420px]" aria-hidden="true" />,
})

/*
  Homepage in the minimal PhD-student style: an introduction (with an
  optional photo floated beside it) in a serif reading column, a narrow News
  column on the right, and small uppercase profile links at the bottom.
  Publications, projects and notes live on their own pages.
*/

/* Placeholder links (e.g. the bare LinkedIn homepage) are not shown */
const isPlaceholder = (href) => !href || /^https?:\/\/(www\.)?linkedin\.com\/?$/.test(href)

const profileLinks = [
  { label: 'Email', href: `mailto:${profile.email}` },
  { label: 'CV', href: profile.cv, newTab: true },
  { label: 'Scholar', href: profile.scholar, newTab: true },
  { label: 'GitHub', href: profile.github, newTab: true },
  { label: 'ORCID', href: profile.orcid, newTab: true },
  { label: 'LinkedIn', href: profile.linkedin, newTab: true },
  { label: 'Twitter', href: profile.twitter, newTab: true },
].filter(l => !isPlaceholder(l.href))

export async function getStaticProps() {
  return {
    props: {
      paperCount: publications.length + underReviewPublications.length,
      acceptedCount: publications.length,
      /* Accepted papers first (newest first), then manuscripts under review */
      selected: [
        ...[...publications].sort((a, b) => (b.year || 0) - (a.year || 0) || b.id - a.id),
        ...underReviewPublications.map(p => ({ ...p, underReview: true })),
      ].filter(p => p.selected).map(paperProps),
      news: [...newsData].sort((a, b) => new Date(b.date) - new Date(a.date) || b.id - a.id),
    },
  }
}

/* "November 2026" or "August 12, 2025" -> "Nov 2026" / "Aug 2025" (CSS uppercases it) */
const shortDate = (d) => {
  const parts = String(d).replace(',', '').split(' ')
  return parts.length >= 2 ? `${parts[0].slice(0, 3)} ${parts[parts.length - 1]}` : d
}

/* The bio opens with "I'm ..."; the greeting replaces that opening */
const bioAfterGreeting = profile.bio.replace(/^I'm\s+/, 'I am ')

/* News items shown before "Show older news" */
const NEWS_SHOWN = 6

export default function Home({ paperCount, acceptedCount, selected, news }) {
  const [allNews, setAllNews] = useState(false)
  const visibleNews = allNews ? news : news.slice(0, NEWS_SHOWN)

  return (
    <>
      <Meta
        title={`${profile.name} — Electrical Engineering Researcher`}
        description="Electrical Engineering undergraduate at IEM Kolkata researching data-center power modeling, stochastic simulation, and smart-grid optimization."
      />
        <div className="home-minimal max-w-[960px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-16">
          <h1 className="sr-only">{profile.name}</h1>

          <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_230px] md:gap-14">

            {/* ═══ MAIN COLUMN: introduction ═══ */}
            <div className="font-display text-parchment-100 text-[1.07rem] leading-[1.7]">
              <div className="home-prose">
                {profile.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.photo}
                    alt={`Photo of ${profile.name}`}
                    width={250}
                    height={250}
                    className="float-none sm:float-left w-44 h-44 sm:w-[250px] sm:h-[250px] object-cover rounded-md mb-4 sm:mb-2 sm:mr-6"
                  />
                )}
                <p>
                  <strong className="font-bold">Hi, I&rsquo;m {profile.firstName}!</strong>{' '}
                  {bioAfterGreeting}
                </p>
                {profile.researchVision.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
                <p>
                  So far I have {paperCount} papers and manuscripts ({acceptedCount} accepted); see my{' '}
                  <Link href="/publications/">publications</Link>, <Link href="/projects/">projects</Link>, and{' '}
                  <a href={profile.cv} target="_blank" rel="noopener noreferrer">CV</a>. I am open to research
                  collaborations, internships, and graduate opportunities; you can reach me at{' '}
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                </p>
              </div>

              {selected.length > 0 && (
                <section aria-labelledby="selected-heading" className="mt-10">
                  <h2 id="selected-heading" className="list-heading">Selected publications</h2>
                  <ul className="paper-list">
                    {selected.map(pub => <Paper key={pub.id} pub={pub} />)}
                  </ul>
                  <p className="mt-4 text-[0.95rem]">
                    <Link href="/publications/">See all publications &rarr;</Link>
                  </p>
                </section>
              )}

              <div className="clear-both">
                <ErrorBoundary message="The 3D scene could not be displayed.">
                  <ComputeGridScene caption="Research overview: AI data-center loads, the power grid, and electric-vehicle charging." />
                </ErrorBoundary>
              </div>

              {/* Profile links, small caps, as a footer row */}
              <nav aria-label="Profile links" className="home-links mt-14 flex flex-wrap gap-x-6 gap-y-2">
                {profileLinks.map(l => (
                  <a
                    key={l.label}
                    href={l.href}
                    target={l.newTab ? '_blank' : undefined}
                    rel={l.newTab ? 'noopener noreferrer' : undefined}
                  >
                    {l.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* ═══ SIDEBAR: news ═══ */}
            <aside aria-labelledby="news-heading" className="home-news">
              <h2 id="news-heading" className="font-body font-semibold text-sm text-parchment-100 border-b border-noir-500 pb-2 mb-4">
                News
              </h2>
              <ul className="space-y-5">
                {visibleNews.map(item => (
                  <li key={item.id}>
                    <p className="font-body text-[0.72rem] uppercase tracking-wide text-parchment-400">{shortDate(item.date)}</p>
                    <p className="font-display text-[0.92rem] leading-snug text-parchment-100 mt-0.5">{item.title}</p>
                  </li>
                ))}
              </ul>
              {news.length > NEWS_SHOWN && (
                <button type="button" className="news-more" aria-expanded={allNews} onClick={() => setAllNews(v => !v)}>
                  {allNews ? 'Show less' : `Show older news (${news.length - NEWS_SHOWN})`}
                </button>
              )}
            </aside>
          </div>
        </div>
    </>
  )
}
