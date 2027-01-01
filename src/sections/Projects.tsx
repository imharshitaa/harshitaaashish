import SectionHeading from '../components/SectionHeading'
import ProjectShowcase from '../components/ProjectShowcase'
import { projects } from '../content'
export default function Projects() {
  return (
    <section id="projects"><div className="container"><SectionHeading title="projects" />
      <div className="projects-grid">{projects.map((p, i) => <ProjectShowcase key={p.title} project={p} index={i} />)}</div>
    </div></section>
  )
}
