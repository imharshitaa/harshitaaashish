import SectionHeading from '../components/SectionHeading'
const cards = [['GH', 'GitHub', 'imharshitaa', 'https://github.com/imharshitaa'], ['in', 'LinkedIn', 'Harshitaa Ashish', 'https://www.linkedin.com/in/harshitaa-ashish-85767621a/'], ['@', 'Email', 'harshitaa729@gmail.com', 'mailto:harshitaa729@gmail.com']]
export default function Contact() {
  return (
    <section id="contact"><div className="container"><SectionHeading title="contact" />
      <div className="contact-grid">{cards.map(([icon, name, text, url]) => <a className="contact-card" key={name} href={url}><div className="contact-icon">{icon}</div><div className="contact-info"><h4>{name}</h4><p>{text}</p></div></a>)}</div>
    </div></section>
  )
}
