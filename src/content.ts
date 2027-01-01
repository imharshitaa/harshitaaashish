import projectList from '../projects/projects.json'
import researchList from '../research/research.json'
import docList from '../docs/docs.json'
import caseList from '../case-studies/case_studies.json'

const md = import.meta.glob(['../{research,docs,case-studies,about}/*.md'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const urls = import.meta.glob(['../{research,case-studies}/*.{pdf,html}', '../assets/{projects,certifications,eca}/*.{png,jpg,jpeg,webp,gif,mp4}', '../assets/ha-ascii-art.mp4'], { query: '?url', import: 'default', eager: true }) as Record<string, string>

export type Project = { title: string; domain: string; summary: string; repo: string; demo: string; stack: string[]; image: string }
export type Entry = { title: string; description: string; file?: string; href?: string; kicker?: string }
export const projects: Project[] = projectList
export const research: Entry[] = researchList
export const docs: Entry[] = docList
export const cases: Entry[] = caseList
export const markdown = (folder: string, file: string) => md[`../${folder}/${file}`]
export const asset = (path: string): string | undefined => urls[`../${path}`]
export const slug = (file: string) => file.replace(/\.\w+$/, '')
/** Where a listed entry opens: external link, in-site reader (Markdown) or the original file. */
export function entryLink(folder: string, e: Entry) {
  const f = e.file ?? e.href ?? ''
  if (f.startsWith('http')) return f
  if (f.endsWith('.md')) return `#/${folder}/${slug(f)}`
  return asset(`${folder}/${f}`)
}
/** Any png, jpg or webp in assets/projects named after the project. */
export const projectImage = (name: string) => ['png', 'jpg', 'jpeg', 'webp'].map(x => asset(`assets/projects/${name}.${x}`)).find(Boolean)
