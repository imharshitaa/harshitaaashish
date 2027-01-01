import { motion } from 'motion/react'
import SectionHeading from '../components/SectionHeading'
import ProjectShowcase from '../components/ProjectShowcase'
import { projects } from '../content'
export default function Projects() {
  return (
    <section id="projects"><SectionHeading title="Projects" note="Security tools and labs I’m building." />
      <div className="projects">
        {projects.map(p => (
          <motion.div key={p.file} className={p.featured ? 'wide' : ''} initial={{ opacity: .3 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <ProjectShowcase project={p} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
