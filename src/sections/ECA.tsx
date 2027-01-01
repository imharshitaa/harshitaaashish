import SectionHeading from '../components/SectionHeading'
import Gallery, { type Item } from '../components/Gallery'
import data from '../../eca.json'
const items = data as Item[]
export default function ECA() {
  return (
    <section id="creative"><SectionHeading title="Creative" note="Art, photography, animation and community." />
      {items.length ? <Gallery items={items} /> : <p className="empty">Work coming soon.</p>}
    </section>
  )
}
