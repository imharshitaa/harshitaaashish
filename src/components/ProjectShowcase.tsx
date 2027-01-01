import { asset, slug, type Project } from '../content'

export default function ProjectShowcase({ project: p }: { project: Project }) {
  const image = p.image && asset(`assets/projects/${p.image}`)
  return (
    <article className={p.featured ? 'project featured' : 'project'}>
      <a className="shot" href={`#/projects/${slug(p.file)}`} aria-label={`${p.title} case study`}>
        {image ? <img src={image} alt={`${p.title} screenshot`} loading="lazy" />
          : <span>Screenshot pending<code>assets/projects/{p.image}</code></span>}
      </a>
      <div>
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
        {!!p.workflow?.length && <ol className="flow">{p.workflow.map(s => <li key={s}>{s}</li>)}</ol>}
        <p className="stack">{p.stack.join(', ')}</p>
        <p className="links"><a href={`#/projects/${slug(p.file)}`}>Read details</a><a href={p.repo}>Source</a>{p.demo && <a href={p.demo}>Demo</a>}</p>
      </div>
    </article>
  )
}
