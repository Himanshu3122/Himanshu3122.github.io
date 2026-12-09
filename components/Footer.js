import { profile } from '../data/profile'

/* Build date, e.g. "December 2026" (set in next.config.js at build time) */
const lastUpdated = process.env.LAST_UPDATED
  ? new Date(process.env.LAST_UPDATED).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })
  : null

export default function Footer() {
  return (
    <footer className="site-footer">
      &copy; {new Date().getFullYear()} {profile.name}
      {lastUpdated && <> &middot; Last updated: {lastUpdated}</>}
    </footer>
  )
}
