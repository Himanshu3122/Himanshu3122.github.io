import Link from 'next/link'
import { useRouter } from 'next/router'
import { profile } from '../data/profile'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Publications', href: '/publications/' },
  { label: 'Projects', href: '/projects/' },
]

/* Plain header: name on the left, three links and the CV on the right. */
export default function Navbar() {
  const { pathname } = useRouter()
  const current = pathname.endsWith('/') ? pathname : `${pathname}/`

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="site-name">{profile.name}</Link>
        <nav aria-label="Primary" className="site-links">
          {links.map(l => (
            <Link key={l.href} href={l.href} aria-current={current === l.href ? 'page' : undefined}>
              {l.label}
            </Link>
          ))}
          <a href={profile.cv} target="_blank" rel="noopener noreferrer">CV</a>
        </nav>
      </div>
    </header>
  )
}
