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
  useEffect(() => {
    const on = () => setHash(location.hash)
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  const page = hash.match(/^#\/(projects|research|docs|case-studies)\/(.+)$/)
  useEffect(() => {
    if (page) scrollTo(0, 0)
    else if (hash.length > 1) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])
  const body = page && markdown(page[1], `${page[2]}.md`)
  return (
    <>
      <Navbar />
      <main>
        {page ? (
          <article className="prose reader">
            <a href={`#${page[1] === 'docs' ? 'documentation' : page[1] === 'case-studies' ? 'research' : page[1]}`}>Back</a>
            <Markdown remarkPlugins={[remarkGfm]}>{body || 'This document was not found.'}</Markdown>
          </article>
        ) : (
          <><Hero /><About /><Experience /><Projects /><Research /><Certifications /><Documentation /><ECA /><Contact /></>
        )}
      </main>
      <Footer />
    </>
  )
}
