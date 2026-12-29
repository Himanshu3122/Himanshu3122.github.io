import { useState } from 'react'
import AuthorHighlight from './AuthorHighlight'

/* The fields a page passes to <Paper/> (keeps page props small) */
const FIELDS = ['id', 'title', 'authorsStr', 'venue', 'year', 'status', 'pdf', 'doi', 'preprint', 'code', 'abstract', 'bibtex', 'underReview', 'earlierTitle']
export const paperProps = (obj) => Object.fromEntries(FIELDS.map(k => [k, obj[k] ?? null]))

/*
  One publication in plain citation style:
    Title
    Authors (owner in bold)
    Venue, year. [PDF] [DOI] [Preprint] [Code] [Abstract] [BibTeX]
  [Abstract] and [BibTeX] open their text below the entry.
*/
export default function Paper({ pub }) {
  const [open, setOpen] = useState(null) // 'abstract' | 'bibtex' | null
  const toggle = (key) => setOpen(o => (o === key ? null : key))

  const links = [
    pub.pdf && { label: 'PDF', href: pub.pdf },
    pub.doi && { label: 'DOI', href: pub.doi.startsWith('http') ? pub.doi : `https://doi.org/${pub.doi}` },
    pub.preprint && { label: 'Preprint', href: pub.preprint },
    pub.code && { label: 'Code', href: pub.code },
  ].filter(Boolean)

  const toggles = [
    pub.abstract && { key: 'abstract', label: 'Abstract' },
    pub.bibtex && { key: 'bibtex', label: 'BibTeX' },
  ].filter(Boolean)

  const venue = (pub.venue || '').replace(/^Under Review\s*·\s*/, '')
  const panelId = (key) => `paper-${pub.id}-${key}`

  return (
    <li className="paper">
      <p className="paper-title">{pub.title}</p>
      <p className="paper-meta"><AuthorHighlight authors={pub.authorsStr} /></p>
      <p className="paper-meta">
        <em>{venue}</em>{pub.year ? `, ${pub.year}` : ''}{pub.underReview ? ' (under review)' : ''}.
        {links.map(l => (
          <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="paper-link">[{l.label}]</a>
        ))}
        {toggles.map(t => (
          <button
            key={t.key}
            type="button"
            className="paper-link paper-toggle"
            aria-expanded={open === t.key}
            aria-controls={panelId(t.key)}
            onClick={() => toggle(t.key)}
          >
            [{t.label}]
          </button>
        ))}
      </p>
      {pub.earlierTitle && (
        <p className="paper-meta paper-note">
          <em>Earlier version on Preprints.org: &ldquo;{pub.earlierTitle}&rdquo;</em>
        </p>
      )}
      {open === 'abstract' && (
        <div id={panelId('abstract')} className="paper-panel"><p>{pub.abstract}</p></div>
      )}
      {open === 'bibtex' && (
        <div id={panelId('bibtex')} className="paper-panel"><pre>{pub.bibtex}</pre></div>
      )}
    </li>
  )
}
