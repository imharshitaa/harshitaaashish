import SectionHeading from '../components/SectionHeading'
import { asset } from '../content'
import list from '../../certifications.json'
export default function Certifications() {
  return (
    <section id="certifications"><SectionHeading title="Certifications" />
      <ul className="certs">
        {list.map(c => (
          <li key={c.title}>
            <img src={asset(`assets/certifications/${c.image}`)} alt="" loading="lazy" />
            <b>{c.title}</b><span>{[c.issuer, c.date].filter(Boolean).join(', ')}</span>
            {c.credentialId && <span>ID {c.credentialId}</span>}
            {c.url && <a href={c.url}>Verify credential</a>}
          </li>
        ))}
      </ul>
    </section>
  )
}
