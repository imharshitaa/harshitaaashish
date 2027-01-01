import SectionHeading from '../components/SectionHeading'
import Gallery, { type Item } from '../components/Gallery'
import data from '../../eca.json'
const items = data as Item[]
export default function ECA() {
  return <section id="extracurriculars"><div className="container"><SectionHeading title="extracurriculars" />{items.length > 0 && <Gallery items={items} />}</div></section>
}
