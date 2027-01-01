import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import jobs from '../../experience.json'
export default function Experience() {
  const [on, setOn] = useState(0)
  const j = jobs[on]
  return (
    <section id="experience"><div className="container"><SectionHeading title="experience" />
      <div className="exp-wrap">
        <div className="exp-tabs" role="tablist" aria-label="Companies">
          {jobs.map((x, i) => <button key={x.organisation} type="button" role="tab" aria-selected={i === on} className={i === on ? 'exp-tab active' : 'exp-tab'} onClick={() => setOn(i)}>{x.organisation}</button>)}
        </div>
        <div role="tabpanel">
          <h3 className="exp-role">{j.role} <span className="at">@ {j.organisation}</span></h3>
          <p className="exp-meta">{[j.dates, j.location].filter(Boolean).join(' · ')}</p>
          <ul className="exp-bullets">{j.responsibilities.map(r => <li key={r}>{r}</li>)}</ul>
          <div className="exp-tags">{j.skills.map(s => <span className="project-tag" key={s}>{s}</span>)}</div>
        </div>
      </div>
    </div></section>
  )
}
