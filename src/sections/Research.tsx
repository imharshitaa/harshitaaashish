import SectionHeading from '../components/SectionHeading'
import { research, cases, entryLink } from '../content'
export default function Research({ kind }: { kind: 'research' | 'case-studies' }) {
  const list = kind === 'research' ? research : cases
  return (
    <div className="container reader"><a href="#research">← Back</a>
      <section><SectionHeading title={kind === 'research' ? 'research' : 'case studies'} />
        <div className="research-list">{list.map(e => <a className="research-item" key={e.title} href={entryLink(kind, e)}><div className="research-info"><h4>{e.title}</h4><p>{e.description}</p></div><span className="research-arrow">→</span></a>)}</div>
      </section>
    </div>
  )
}
