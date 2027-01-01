import Markdown from 'react-markdown'
import SectionHeading from '../components/SectionHeading'
import { markdown } from '../content'
export default function About() {
  return <section id="about"><SectionHeading title="About" /><div className="prose lead"><Markdown>{markdown('about', 'about.md')}</Markdown></div></section>
}
