import '../styles/globals.css'
import Head from 'next/head'
import localFont from 'next/font/local'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

/*
  Fonts are self-hosted from styles/fonts/ (latin subset, downloaded once
  from Google Fonts), so the build never needs the network. Both are
  variable fonts: one file covers every weight in the range.
    Source Serif 4: page text and headings
    Inter: small interface labels (menu, dates)
*/
const sourceSerif = localFont({
  src: [
    { path: '../styles/fonts/SourceSerif4-latin.woff2', weight: '200 900', style: 'normal' },
    { path: '../styles/fonts/SourceSerif4-Italic-latin.woff2', weight: '200 900', style: 'italic' },
  ],
  display: 'swap',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
})

const inter = localFont({
  src: '../styles/fonts/Inter-latin.woff2',
  weight: '100 900',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
})

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </Head>
      <style jsx global>{`
        :root {
          --font-display: ${sourceSerif.style.fontFamily};
          --font-body: ${inter.style.fontFamily};
        }
      `}</style>
      <a href="#main" className="skip-link">Skip to main content</a>
      <Navbar />
      {/* tabIndex={-1} lets the skip link move focus here, not just scroll. */}
      <main id="main" tabIndex={-1}>
        <Component {...pageProps} />
      </main>
      <Footer />
    </>
  )
}
