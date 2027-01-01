import { faGithub, faLinkedin, faMedium } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope, type IconDefinition } from '@fortawesome/free-solid-svg-icons'
import SectionHeading from '../components/SectionHeading'
const links: [IconDefinition, string, string][] = [
  [faGithub, 'GitHub', 'https://github.com/imharshitaa'],
  [faLinkedin, 'LinkedIn', 'https://www.linkedin.com/in/harshitaa-ashish-85767621a/'],
  [faMedium, 'Medium', 'https://medium.com/@imharshitaa'],
  [faEnvelope, 'Email me', 'mailto:harshitaa729@gmail.com'],
]
export default function Contact() {
  return (
    <section id="contact"><div className="container"><SectionHeading title="contact" />
      <div className="logos">
        {links.map(([{ icon: [w, h, , , path] }, name, url]) => (
          <a key={name} href={url} aria-label={name} title={name} {...(url.startsWith('http') && { target: '_blank', rel: 'noopener' })}>
            <svg viewBox={`0 0 ${w} ${h}`} fill="currentColor" aria-hidden="true"><path d={String(path)} /></svg>
          </a>
        ))}
      </div>
    </div></section>
  )
}
