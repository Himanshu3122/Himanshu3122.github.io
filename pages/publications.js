import Meta from '../components/Meta'
import Paper from '../components/Paper'
import { profile } from '../data/profile'
import { publications } from '../data/publications'
import { underReviewPublications } from '../data/underReview'

const FIELDS = ['id', 'title', 'authorsStr', 'venue', 'year', 'status', 'pdf', 'doi', 'preprint', 'code', 'abstract', 'bibtex']
const pick = (obj) => Object.fromEntries(FIELDS.map(k => [k, obj[k] ?? null]))

export async function getStaticProps() {
  const newestFirst = (a, b) => (b.year || 0) - (a.year || 0) || b.id - a.id
  return {
    props: {
      accepted: [...publications].sort(newestFirst).map(pick),
      underReview: [...underReviewPublications].sort((a, b) => b.id - a.id).map(pick),
    },
  }
}

export default function Publications({ accepted, underReview }) {
  return (
    <>
      <Meta
        title="Publications"
        description={`Publications and manuscripts under review by ${profile.name} on data-center power modeling, multi-agent systems, and safe reinforcement learning.`}
      />
      <div className="page">
        <h1 className="page-title">Publications</h1>
        <p className="page-lede">
          Also on{' '}
          <a href={profile.scholar} target="_blank" rel="noopener noreferrer">Google Scholar</a>.
        </p>

        <h2 className="list-heading">Accepted</h2>
        <ul className="paper-list">
          {accepted.map(pub => <Paper key={pub.id} pub={pub} />)}
        </ul>

        <h2 className="list-heading">Under review</h2>
        <ul className="paper-list">
          {underReview.map(pub => <Paper key={pub.id} pub={pub} />)}
        </ul>
      </div>
    </>
  )
}
