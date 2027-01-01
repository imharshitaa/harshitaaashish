import { useEffect, useRef } from 'react'
import Markdown from 'react-markdown'
import SectionHeading from '../components/SectionHeading'
import { markdown } from '../content'
import skills from '../../skills.json'
import certs from '../../certifications.json'

export default function About({ onClose }: { onClose: () => void }) {
  const back = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    back.current?.focus()
    document.body.classList.add('about-open')
    addEventListener('keydown', key)
    return () => { removeEventListener('keydown', key); document.body.classList.remove('about-open') }
  }, [])
  return (
    <div className="about-view" role="dialog" aria-modal="true" aria-label="About"><div className="container">
      <div className="about-view-header"><button ref={back} type="button" className="link-btn" onClick={onClose}>← Home</button></div>
      <section>
        <SectionHeading title="about" />
        <div className="about-content">
          <div className="about-text"><Markdown>{markdown('about', 'about.md')}</Markdown></div>
          <div className="cert-mini"><h4>// education &amp; certifications</h4>
            <div className="cert-item"><div><div className="cert-name">BTech, Computer Science Engineering</div><div className="cert-org">Vellore Institute of Technology · 2021–2025</div><div className="cert-org">Cybersecurity &amp; Digital Forensics · GPA: 8.01</div></div></div>
            {certs.slice(0, 2).map(c => <div className="cert-item" key={c.title}><div><div className="cert-name">{c.title}</div><div className="cert-org">{c.issuer} · {c.date}</div><div className="cert-org">Credential ID: {c.credentialId}</div></div></div>)}
          </div>
        </div>
      </section>
      <section>
        <SectionHeading title="skills" />
        <div className="skills-grid">{skills.map(s => <div className="skill-category" key={s.title}><h4>{s.title}</h4><div className="skill-list">{s.items.map(i => <span className="skill-item" key={i}>{i}</span>)}</div></div>)}</div>
      </section>
    </div></div>
  )
}
