import { useRef } from 'react'
import SectionHeading from '../components/SectionHeading'
import { docs, entryLink } from '../content'
const more = [
  { kicker: 'RESEARCH / NOTES', title: 'Research Notes & Papers', description: 'Collected security research, technical explorations and reading notes.', to: '#/research', open: 'Explore research' },
  { kicker: 'CASE STUDIES / ENGINEERING', title: 'Security Case Studies', description: 'Security architecture breakdowns, vulnerability analysis and remediation strategies.', to: '#/case-studies', open: 'Explore case studies' },
]
export default function Documentation() {
  const track = useRef<HTMLDivElement>(null)
  const scroll = (d: number) => track.current?.scrollBy({ left: d * Math.max(260, track.current.clientWidth * .78), behavior: 'smooth' })
  const cards = [...docs.map(d => ({ ...d, to: entryLink('docs', d), open: 'Read document' })), ...more]
  return (
    <section id="research" className="documentation-section"><div className="container"><SectionHeading title="documentation" />
      <p className="documentation-intro">Research notes, technical guides, case studies and engineering write-ups — collected in one place.</p>
      <div className="documentation-carousel-wrap">
        <button className="doc-scroll" type="button" aria-label="Scroll left" onClick={() => scroll(-1)}>‹</button>
        <div className="documentation-carousel" ref={track} tabIndex={0}>
          {cards.map(c => <a className="documentation-card" key={c.title} href={c.to}><span className="doc-kicker">{c.kicker}</span><h3>{c.title}</h3><p>{c.description}</p><span className="doc-open">{c.open} ↗</span></a>)}
        </div>
        <button className="doc-scroll" type="button" aria-label="Scroll right" onClick={() => scroll(1)}>›</button>
      </div>
      <div className="doc-carousel-hint">SCROLL OR DRAG TO EXPLORE <span>← →</span></div>
    </div></section>
  )
}
