import SectionHeading from '../components/SectionHeading'
import { asset } from '../content'
import list from '../../certifications.json'
const [main, ...others] = list
const src = (image: string) => asset(`assets/certifications/${image}`)
export default function Certifications() {
  return (
    <section id="certifications"><div className="container"><SectionHeading title="Certifications & Licenses" />
      <article className="cert-featured">
        <img src={src(main.image)} alt={`${main.title} badge`} />
        <div>
          <h3>{main.title}</h3>
          <p>{main.description}</p>
          <p className="certification-issuer">{main.issuer} · {main.date} · Credential ID {main.credentialId}</p>
          <a href={main.url}>Verify credential →</a>
        </div>
      </article>
      <ul className="badges">
        {others.map(c => (
          <li className="badge" tabIndex={0} key={c.title}>
            <img src={src(c.image)} alt={c.title} loading="lazy" />
            <div className="badge-info"><b>{c.title}</b><span>{[c.issuer, c.date].filter(Boolean).join(' · ')}</span><span>{c.description}</span></div>
          </li>
        ))}
      </ul>
    </div></section>
  )
}
