const links = [['experience', 'Experience'], ['projects', 'Projects'], ['certifications', 'Certs'], ['research', 'Research'], ['extracurriculars', 'ECA']]
export default function Navbar() {
  return (
    <header><div className="container"><div className="header-inner">
      <div className="logo"><span className="terminal-path">harshitaa.ashish@portfolio:-$</span></div>
      <nav>{links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
    </div></div></header>
  )
}
