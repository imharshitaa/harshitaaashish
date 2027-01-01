import { useEffect, useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Loader from './components/Loader'
import Certifications from './sections/Certifications'
import Documentation from './sections/Documentation'
import ECA from './sections/ECA'
import Contact from './sections/Contact'
import { markdown } from './content'

export default function App() {
  const [hash, setHash] = useState(location.hash)
  const [loading, setLoading] = useState(!matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => { const t = setTimeout(() => setLoading(false), 2000); return () => clearTimeout(t) }, [])
  useEffect(() => {
    const on = () => setHash(location.hash)
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  const page = hash.match(/^#\/(research|docs|case-studies)\/(.+)$/)
  const about = hash === '#about'
  useEffect(() => {
    if (page) scrollTo(0, 0)
    else if (hash.length > 1 && !about) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])
  const close = () => { history.replaceState(null, '', location.pathname); setHash('') }
  return (
    <>
      {loading && <Loader />}
      <Navbar />
      <main>
        {page ? (
          <article className="container prose reader">
            <a href="#research">← Back</a>
            <Markdown remarkPlugins={[remarkGfm]}>{markdown(page[1], `${page[2]}.md`) || 'This document was not found.'}</Markdown>
          </article>
        ) : (
          <><Hero ready={!loading} onAbout={() => { location.hash = 'about' }} /><Experience /><Projects /><Certifications /><Documentation /><ECA /><Contact /></>
        )}
      </main>
      {about && <About onClose={close} />}
      <Footer />
    </>
  )
}
