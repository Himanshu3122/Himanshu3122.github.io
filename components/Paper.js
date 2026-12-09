import AuthorHighlight from './AuthorHighlight'

/*
  One publication in plain citation style:
    Title
    Authors (owner in bold)
    Venue, year. [PDF] [DOI] [Preprint] [Code] [BibTeX]
  BibTeX and abstract open in place with <details>, no JavaScript needed.
*/
export default function Paper({ pub }) {
  const links = [
    pub.pdf && { label: 'PDF', href: pub.pdf },
    pub.doi && { label: 'DOI', href: pub.doi.startsWith('http') ? pub.doi : `https://doi.org/${pub.doi}` },
    pub.preprint && { label: 'Preprint', href: pub.preprint },
    pub.code && { label: 'Code', href: pub.code },
  ].filter(Boolean)

  const venue = (pub.venue || '').replace(/^Under Review\s*·\s*/, '')

  return (
    <li className="paper">
      <p className="paper-title">{pub.title}</p>
      <p className="paper-meta"><AuthorHighlight authors={pub.authorsStr} /></p>
      <p className="paper-meta">
        <em>{venue}</em>{pub.year ? `, ${pub.year}` : ''}.
        {links.map(l => (
          <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="paper-link">[{l.label}]</a>
        ))}
      </p>
      {pub.abstract && (
        <details className="paper-details">
          <summary>Abstract</summary>
          <p>{pub.abstract}</p>
        </details>
      )}
      {pub.bibtex && (
        <details className="paper-details">
          <summary>BibTeX</summary>
          <pre>{pub.bibtex}</pre>
        </details>
      )}
    </li>
  )
}
