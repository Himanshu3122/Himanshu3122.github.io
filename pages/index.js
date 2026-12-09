import Link from 'next/link'
import dynamic from 'next/dynamic'
import PageTransition from '../components/PageTransition'
import { profile } from '../data/profile'
import { publications } from '../data/publications'
import { underReviewPublications } from '../data/underReview'
import { projects } from '../data/projects'
import { blogPosts } from '../data/blog'
import { newsData } from './news'

import Meta from '../components/Meta'
import AuthorHighlight from '../components/AuthorHighlight'
import ErrorBoundary from '../components/ErrorBoundary'
/* Three.js scene: client-only, and kept out of the initial bundle */
const ComputeGridScene = dynamic(() => import('../components/ComputeGridScene'), {
  ssr: false,
  loading: () => <div className="h-[280px] sm:h-[360px] lg:h-[420px]" aria-hidden="true" />,
})

/*
  Homepage in the classic academic layout used by researcher sites at top
  universities: name, affiliation and links beside an (optional) photo, a
  short bio, then News, Publications, Projects and Notes as plain lists.
*/

/* Placeholder links (e.g. the bare LinkedIn homepage) are not shown */
const isPlaceholder = (href) => !href || /^https?:\/\/(www\.)?linkedin\.com\/?$/.test(href)

const contactLinks = [
  { label: 'Email', href: `mailto:${profile.email}` },
  { label: 'CV', href: profile.cv, newTab: true },
  { label: 'Google Scholar', href: profile.scholar, newTab: true },
  { label: 'GitHub', href: profile.github, newTab: true },
  { label: 'ORCID', href: profile.orcid, newTab: true },
  { label: 'LinkedIn', href: profile.linkedin, newTab: true },
  { label: 'X', href: profile.twitter, newTab: true },
].filter(l => !isPlaceholder(l.href))

/* Copies only the listed fields; undefined becomes null so props serialize. */
const pick = (obj, keys) => Object.fromEntries(keys.map(k => [k, obj[k] ?? null]))

const PAPER_FIELDS = ['id', 'title', 'authorsStr', 'venue', 'venueShort', 'year', 'status', 'statusLabel', 'code', 'preprint', 'pdf', 'doi', 'bibtex']

/*
  Everything derived from the content data is computed at build time and
  passed in as props, so abstracts and note bodies aren't shipped as JS.
*/
export async function getStaticProps() {
  const byNewest = (a, b) => (b.year || 0) - (a.year || 0) || b.id - a.id

  const accepted = [...publications].sort(byNewest)
    .map(p => ({ ...pick(p, PAPER_FIELDS), bibtex: Boolean(p.bibtex) }))
  const underReview = [...underReviewPublications].sort((a, b) => b.id - a.id)
    .map(p => ({ ...pick(p, PAPER_FIELDS), bibtex: Boolean(p.bibtex) }))

  return {
    props: {
      accepted,
      underReview,
      projectCount: projects.length,
      blogCount: blogPosts.length,
      featuredProjects: projects.filter(p => p.featured).slice(0, 4)
        .map(p => pick(p, ['id', 'title', 'status', 'description', 'github'])),
      recentBlog: blogPosts.slice(0, 3)
        .map(p => pick(p, ['id', 'title', 'category', 'readTime'])),
      recentNews: [...newsData].sort((a, b) => new Date(b.date) - new Date(a.date) || b.id - a.id).slice(0, 6),
    },
  }
}

/* "November 2026" -> "Nov 2026" */
const shortDate = (d) => {
  const [month, year] = String(d).split(' ')
  return year ? `${month.slice(0, 3)} ${year}` : d
}

function Section({ id, title, action, children }) {
  return (
    <section id={id} className="mt-14 sm:mt-16" aria-labelledby={`${id}-heading`}>
      <div className="flex items-baseline justify-between gap-4 border-b border-noir-500 pb-2 mb-5">
        <h2 id={`${id}-heading`} className="font-display text-2xl text-parchment-100">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}

function MoreLink({ href, children }) {
  return (
    <Link href={href} className="text-sm text-gold-400 hover:underline whitespace-nowrap">
      {children} &rarr;
    </Link>
  )
}

/* One publication in citation style: title, authors, venue, then [links] */
function Paper({ pub }) {
  const links = [
    pub.pdf && { label: 'PDF', href: pub.pdf },
    pub.doi && { label: 'DOI', href: pub.doi.startsWith('http') ? pub.doi : `https://doi.org/${pub.doi}` },
    pub.preprint && { label: 'Preprint', href: pub.preprint },
    pub.code && { label: 'Code', href: pub.code },
  ].filter(Boolean)

  return (
    <li className="py-3">
      <p className="font-display text-[1.05rem] text-parchment-100 leading-snug font-semibold">{pub.title}</p>
      <p className="text-sm text-parchment-300 mt-1 leading-relaxed">
        <AuthorHighlight authors={pub.authorsStr} />
      </p>
      <p className="text-sm text-parchment-400 mt-0.5 leading-relaxed">
        <em>{pub.venueShort}</em>
        {pub.status === 'accepted' && <span className="ml-2 text-emerald-700 dark:text-emerald-400 font-medium">Accepted</span>}
        {pub.status === 'published' && <span className="ml-2 text-emerald-700 dark:text-emerald-400 font-medium">Published</span>}
        {(links.length > 0 || pub.bibtex) && (
          <span className="ml-2 inline-flex flex-wrap gap-x-2">
            {links.map(l => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="text-gold-400 hover:underline">
                [{l.label}]
              </a>
            ))}
            {pub.bibtex && (
              <Link href="/research/" className="text-gold-400 hover:underline">[BibTeX]</Link>
            )}
          </span>
        )}
      </p>
    </li>
  )
}

export default function Home({
  accepted, underReview, projectCount, blogCount,
  featuredProjects, recentBlog, recentNews,
}) {
  return (
    <>
      <Meta
        title={`${profile.name} — Electrical Engineering Researcher`}
        description="Electrical Engineering undergraduate at IEM Kolkata researching data-center power modeling, stochastic simulation, and smart-grid optimization."
      />
      <PageTransition>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-28 sm:pt-32 pb-20">

          {/* ═══ HEADER: photo + name, affiliation, links, bio ═══ */}
          <header className={`grid gap-8 items-start ${profile.photo ? 'sm:grid-cols-[200px_1fr]' : ''}`}>
            {profile.photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.photo}
                alt={`Photo of ${profile.name}`}
                width={200}
                height={200}
                className="w-40 h-40 sm:w-[200px] sm:h-[200px] rounded-md object-cover border border-noir-500"
              />
            )}
            <div>
              <h1 className="font-display text-4xl sm:text-5xl text-parchment-100 leading-tight">
                {profile.name}
              </h1>
              <p className="mt-3 text-base sm:text-lg text-parchment-200 leading-relaxed">
                Undergraduate Researcher, Electrical Engineering
                <br />
                {profile.institution}
              </p>

              <nav aria-label="Contact and profile links" className="mt-4 flex flex-wrap items-center gap-x-1 gap-y-1 text-[0.95rem]">
                {contactLinks.map((l, i) => (
                  <span key={l.label} className="inline-flex items-center">
                    {i > 0 && <span className="text-parchment-400 mx-1.5" aria-hidden="true">·</span>}
                    <a
                      href={l.href}
                      target={l.newTab ? '_blank' : undefined}
                      rel={l.newTab ? 'noopener noreferrer' : undefined}
                      className="text-gold-400 hover:underline"
                    >
                      {l.label}
                    </a>
                  </span>
                ))}
              </nav>

              <div className="mt-6 space-y-4 text-parchment-200 leading-relaxed text-[1.02rem]">
                <p>{profile.bio}</p>
                <p>
                  I am open to research collaborations, internships, and graduate opportunities in
                  data-center energy modeling, power systems, and machine learning for computing systems.{' '}
                  <Link href="/about/" className="text-gold-400 hover:underline">More about me</Link>
                  {' · '}
                  <Link href="/contact/" className="text-gold-400 hover:underline">Contact</Link>
                </p>
              </div>
            </div>
          </header>

          {/* ═══ NEWS ═══ */}
          <Section id="news" title="News" action={<MoreLink href="/news/">All news</MoreLink>}>
            <ul className="space-y-2.5">
              {recentNews.map(item => (
                <li key={item.id} className="grid grid-cols-[5.5rem_1fr] gap-3 text-[0.97rem] leading-relaxed">
                  <span className="text-parchment-400 tabular-nums">{shortDate(item.date)}</span>
                  <span className="text-parchment-200">{item.title}</span>
                </li>
              ))}
            </ul>
          </Section>

          {/* ═══ RESEARCH ═══ */}
          <Section id="research" title="Research">
            {profile.researchVision.split('\n\n').map((para, i) => (
              <p key={i} className={`text-parchment-200 leading-relaxed text-[1.02rem] ${i > 0 ? 'mt-4' : ''}`}>
                {para}
              </p>
            ))}
            <figure className="mt-6">
              <ErrorBoundary message="The 3D scene could not be displayed.">
                <ComputeGridScene />
              </ErrorBoundary>
              <figcaption className="text-sm text-parchment-400 text-center mt-1">
                Research overview: AI data-center loads, the power grid, and electric-vehicle charging.
              </figcaption>
            </figure>
            <p className="mt-6 text-[0.97rem] text-parchment-300 leading-relaxed">
              <span className="text-parchment-100 font-medium">Interests:</span>{' '}
              {profile.researchInterests.join('; ')}.
            </p>
          </Section>

          {/* ═══ PUBLICATIONS ═══ */}
          <Section
            id="publications"
            title="Publications"
            action={<MoreLink href="/research/">Full list</MoreLink>}
          >
            <h3 className="text-sm font-semibold uppercase tracking-wide text-parchment-400 mt-1">Accepted</h3>
            <ul className="divide-y divide-noir-500/70">
              {accepted.map(pub => <Paper key={pub.id} pub={pub} />)}
            </ul>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-parchment-400 mt-6">Under review</h3>
            <ul className="divide-y divide-noir-500/70">
              {underReview.map(pub => <Paper key={pub.id} pub={pub} />)}
            </ul>
          </Section>

          {/* ═══ PROJECTS ═══ */}
          <Section
            id="projects"
            title="Selected Projects"
            action={<MoreLink href="/projects/">All {projectCount} projects</MoreLink>}
          >
            <ul className="space-y-4">
              {featuredProjects.map(project => (
                <li key={project.id} className="leading-relaxed">
                  <span className="font-display font-semibold text-parchment-100">{project.title}</span>
                  <span className="text-sm text-parchment-400"> · {project.status}</span>
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="ml-2 text-sm text-gold-400 hover:underline">[Code]</a>
                  )}
                  <p className="text-[0.97rem] text-parchment-300 mt-0.5">{project.description}</p>
                </li>
              ))}
            </ul>
          </Section>

          {/* ═══ NOTES ═══ */}
          {recentBlog.length > 0 && (
            <Section
              id="notes"
              title="Research Notes"
              action={<MoreLink href="/blog/">All {blogCount} notes</MoreLink>}
            >
              <ul className="space-y-2.5">
                {recentBlog.map(post => (
                  <li key={post.id} className="leading-relaxed">
                    <Link href={`/blog/#note-${post.id}`} className="text-gold-400 hover:underline">{post.title}</Link>
                    <span className="text-sm text-parchment-400"> · {post.category} · {post.readTime}</span>
                  </li>
                ))}
              </ul>
            </Section>
          )}

        </div>
      </PageTransition>
    </>
  )
}
