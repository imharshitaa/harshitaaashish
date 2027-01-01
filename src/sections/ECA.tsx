import SectionHeading from '../components/SectionHeading'
import Gallery, { type Item } from '../components/Gallery'
import data from '../../eca.json'
const gallery = data.gallery as Item[]
export default function ECA() {
  return (
    <section id="extracurriculars"><div className="container"><SectionHeading title="extracurriculars" />
      <div className="socials">
        {data.accounts.map(a => (
          <a className="contact-card" key={a.url} href={a.url} target="_blank" rel="noopener">
            <div className="contact-info"><h4>{a.title}</h4><p>{a.text}</p><p>Open on Instagram ↗</p></div>
          </a>
        ))}
      </div>
      {gallery.length > 0 && <Gallery items={gallery} />}
    </div></section>
  )
}
