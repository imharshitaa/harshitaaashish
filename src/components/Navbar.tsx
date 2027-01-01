import { useEffect, useState } from 'react'
import { FileCode2, Menu, X } from 'lucide-react'
const tabs = ['about', 'experience', 'projects', 'research', 'creative']

export default function Navbar() {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setActive(tabs.filter(id => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 160).pop() ?? '')
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav className="nav" aria-label="Main">
      <a className="workspace" href="#top">harshitaa-ashish / portfolio</a>
      <button className="menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      <ul className={open ? 'open' : ''}>
        {tabs.map(t => <li key={t}><a href={`#${t}`} aria-current={active === t ? 'location' : undefined} onClick={() => setOpen(false)}><FileCode2 size={14} />{t}.tsx</a></li>)}
      </ul>
    </nav>
  )
}
