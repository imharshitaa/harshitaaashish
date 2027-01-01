import { useEffect, useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Research from './sections/Research'
import Certifications from './sections/Certifications'
import Documentation from './sections/Documentation'
import ECA from './sections/ECA'
import Contact from './sections/Contact'
import { markdown } from './content'

export default function App() {
  const [hash, setHash] = useState(location.hash)
  const [loading, setLoading] = useState(!matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => { const t = setTimeout(() => setLoading(false), 900); return () => clearTimeout(t) }, [])
  useEffect(() => {
    const on = () => setHash(location.hash)
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  const page = hash.match(/^#\/(projects|research|docs|case-studies)\/(.+)$/)
  const list = hash === '#/research' ? 'research' : hash === '#/case-studies' ? 'case-studies' : null
  const about = hash === '#about'
  useEffect(() => {
    if (page || list) scrollTo(0, 0)
    else if (hash.length > 1 && !about) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])
  const close = () => { history.replaceState(null, '', location.pathname); setHash('') }
  return (
    <>
      {loading && <div className="site-loader" role="status"><div className="loader-terminal">
        <div className="loader-top"><span className="loader-dot" /><span>harshitaa — zsh</span></div>
        <div className="loader-line">initialising portfolio...</div>
        <div className="loader-line">loading projects, research &amp; credentials</div>
        <div className="loader-progress"><span /></div>
      </div></div>}
      <Navbar />
      <main>
        {page ? (
          <article className="container prose reader">
            <a href={page[1] === 'projects' ? '#projects' : page[1] === 'docs' ? '#research' : `#/${page[1]}`}>← Back</a>
            <Markdown remarkPlugins={[remarkGfm]}>{markdown(page[1], `${page[2]}.md`) || 'This document was not found.'}</Markdown>
          </article>
        ) : list ? <Research kind={list} /> : (
          <><Hero onAbout={() => { location.hash = 'about' }} /><Experience /><Projects /><Certifications /><Documentation /><ECA /><Contact /></>
        )}
      </main>
      {about && <About onClose={close} />}
      <Footer />
    </>
  )
}
