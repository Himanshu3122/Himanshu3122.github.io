import Link from 'next/link'
import Meta from '../components/Meta'

export default function NotFound() {
  return (
    <>
      <Meta title="Page not found" description="Page not found." robots="noindex, follow" />
      <div className="page">
        <h1 className="page-title">Page not found</h1>
        <p className="page-lede">
          This page doesn&rsquo;t exist. Try the <Link href="/">homepage</Link>,{' '}
          <Link href="/publications/">publications</Link> or <Link href="/projects/">projects</Link>.
        </p>
      </div>
    </>
  )
}
