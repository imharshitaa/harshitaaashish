import SectionHeading from '../components/SectionHeading'
import jobs from '../../experience.json'
export default function Experience() {
  return (
    <section id="experience"><SectionHeading title="Experience" />
      {jobs.map((j, n) => (
        <details className="job" key={j.organisation} open={n === 0}>
          <summary><b>{j.organisation}</b><span>{j.role}</span><time>{j.dates}</time></summary>
          {j.location && <p className="stack">{j.location}</p>}
          <ul>{j.responsibilities.map(r => <li key={r}>{r}</li>)}</ul>
          <p className="stack">{j.skills.join(', ')}</p>
        </details>
      ))}
    </section>
  )
}
