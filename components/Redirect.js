import Head from 'next/head'
import Link from 'next/link'
import { useEffect } from 'react'
import { useRouter } from 'next/router'
import { SITE_URL } from '../data/site'

/*
  Old addresses (from the previous version of the site) forward to their
  new home, so existing links keep working. The meta refresh covers
  visitors without JavaScript; search engines are told not to index it.
*/
export default function Redirect({ to }) {
  const router = useRouter()
  useEffect(() => { router.replace(to) }, [router, to])
  return (
    <>
      <Head>
        <meta httpEquiv="refresh" content={`0; url=${to}`} />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href={`${SITE_URL}${to}`} />
      </Head>
      <div className="page">
        <p className="page-lede">This page has moved: <Link href={to}>{to}</Link></p>
      </div>
    </>
  )
}
