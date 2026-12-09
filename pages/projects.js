import Meta from '../components/Meta'
import { profile } from '../data/profile'
import { projects } from '../data/projects'

const FIELDS = ['id', 'title', 'status', 'description', 'approach', 'results', 'technologies', 'github', 'demo']
const pick = (obj) => Object.fromEntries(FIELDS.map(k => [k, obj[k] ?? null]))

export async function getStaticProps() {
  /* Ongoing work first, then the rest in their listed order */
  const order = (p) => (p.status === 'Ongoing' ? 0 : 1)
  return {
    props: {
      items: [...projects].sort((a, b) => order(a) - order(b) || a.id - b.id).map(pick),
    },
  }
}

export default function Projects({ items }) {
  return (
    <>
      <Meta
        title="Projects"
        description={`Research projects by ${profile.name}: data-center power modeling, grid stability, EV charging, and multi-agent systems.`}
      />
      <div className="page">
        <h1 className="page-title">Projects</h1>
        <p className="page-lede">
          Code for most projects is on{' '}
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>.
        </p>

        <ul className="project-list">
          {items.map(p => (
            <li key={p.id} className="project">
              <p className="paper-title">
                {p.title}
                {p.status === 'Ongoing' && <span className="project-status"> (ongoing)</span>}
              </p>
              <p className="project-text">{p.description}</p>
              {p.results && <p className="project-text"><span className="project-label">Findings.</span> {p.results}</p>}
              <p className="paper-meta">
                {p.technologies?.length > 0 && <span>{p.technologies.join(', ')}.</span>}
                {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="paper-link">[Code]</a>}
                {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="paper-link">[Demo]</a>}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
