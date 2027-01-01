import SectionHeading from '../components/SectionHeading'
import { research, cases, entryLink } from '../content'
export default function Research() {
  return (
    <section id="research"><SectionHeading title="Research" note="Papers, explorations and case studies." />
      <ul className="index">
        {research.map(e => <li key={e.title}><a href={entryLink('research', e)}><b>{e.title}</b><span>{e.description}</span></a></li>)}
        {cases.map(e => <li key={e.title}><a href={entryLink('case-studies', e)}><b>{e.title}</b><span>{e.description}</span></a></li>)}
      </ul>
    </section>
  )
}
