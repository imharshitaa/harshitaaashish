import SectionHeading from '../components/SectionHeading'
import { asset } from '../content'
import list from '../../certifications.json'
export default function Certifications() {
  return (
    <section id="certifications" className="certifications-section"><div className="container"><SectionHeading title="Certifications & Licenses" />
      <p className="certifications-intro">Professional credentials and continued learning in cybersecurity and AI engineering.</p>
      <div className="certifications-grid">
        {list.map((c, i) => (
          <article className="certification-card" tabIndex={0} key={c.title}>
            <div className="certification-preview"><img src={asset(`assets/certifications/${c.image}`)} alt={`${c.title} badge`} loading="lazy" /></div>
            <div className="certification-topline"><span>{String(i + 1).padStart(2, '0')}</span><span className="certification-mark">{c.image === 'badge-ceh.png' ? 'CEH' : c.issuer.split(' ')[0].slice(0, 6)}</span></div>
            <h3>{c.title}</h3>
            <p className="certification-issuer">{c.issuer}</p>
            {(c.date || c.url) && <div className="certification-meta">{c.date && <span>{c.date}</span>}{c.credentialId && <span>Credential ID: {c.credentialId}</span>}{c.url && <a href={c.url}>Verify</a>}</div>}
          </article>
        ))}
      </div>
    </div></section>
  )
}
