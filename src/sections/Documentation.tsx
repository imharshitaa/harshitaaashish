import SectionHeading from '../components/SectionHeading'
import { docs, research, cases, entryLink, type Entry } from '../content'
const groups: [string, string, Entry[]][] = [['Documentation', 'docs', docs], ['Research', 'research', research], ['Case studies', 'case-studies', cases]]
export default function Documentation() {
  return (
    <section id="research"><div className="container"><SectionHeading title="research & documentation" />
      {groups.map(([name, folder, list]) => (
        <div className="doc-group" key={folder}><h3>{name}</h3>
          <ul>{list.map(e => <li key={e.title}><a href={entryLink(folder, e)}>{e.title}</a> <span>: {e.description}</span></li>)}</ul>
        </div>
      ))}
    </div></section>
  )
}
