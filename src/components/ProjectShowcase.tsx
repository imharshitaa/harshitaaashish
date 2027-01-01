import { projectImage, type Project } from '../content'
export default function ProjectShowcase({ project: p, index }: { project: Project; index: number }) {
  const image = projectImage(p.image)
  return (
    <article className="project-card">
      <a className="project-card-hit" href={p.repo} aria-label={`${p.title} on GitHub`} />
      <div className="project-preview">
        {image ? <img src={image} alt={`${p.title} screenshot`} loading="lazy" />
          : <span className="project-preview-fallback">{p.title.toUpperCase()}</span>}
      </div>
      <div className="project-header"><span className="project-index">[{String(index + 1).padStart(2, '0')}]</span></div>
      <h3 className="project-title">{p.title}</h3>
      <p className="project-domain">{p.domain}</p>
      <p className="project-desc">{p.summary}</p>
      <div className="project-links">
        <a className="link-btn" href={p.repo} target="_blank" rel="noopener">GitHub</a>
        {p.demo ? <a className="link-btn" href={p.demo} target="_blank" rel="noopener">Demo</a> : <span className="project-soon">Demo coming soon</span>}
      </div>
      <div className="project-tags">{p.stack.map(t => <span className="project-tag" key={t}>{t}</span>)}</div>
    </article>
  )
}
