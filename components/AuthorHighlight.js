import { profile } from '../data/profile'

const AUTHOR_REGEX = new RegExp(`(${profile.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`)

/* Renders an author string with the site owner's name in bold */
export default function AuthorHighlight({ authors }) {
  return authors.split(AUTHOR_REGEX).map((part, i) =>
    AUTHOR_REGEX.test(part)
      ? <strong key={i} className="author-self">{part}</strong>
      : <span key={i}>{part}</span>
  )
}
