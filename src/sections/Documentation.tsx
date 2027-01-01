import { FileText, Folder } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { docs, entryLink } from '../content'
export default function Documentation() {
  return (
    <section id="documentation"><SectionHeading title="Documentation" />
      <p className="folder"><Folder size={16} /> docs/</p>
      <ul className="tree">{docs.map(d => <li key={d.title}><a href={entryLink('docs', d)}><FileText size={15} />{d.title}<span>{d.description}</span></a></li>)}</ul>
    </section>
  )
}
