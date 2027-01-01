import { useEffect, useState } from 'react'
import TerminalWindow from '../components/TerminalWindow'
import { asset } from '../content'
const full = ">_ Hey! I'm Harshitaa"
const accent = full.indexOf('Harshitaa')

export default function Hero({ onAbout, ready }: { onAbout: () => void; ready: boolean }) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const [n, setN] = useState(still ? full.length : 0)
  useEffect(() => {
    if (!ready || n >= full.length) return
    const t = setTimeout(() => setN(n + 1), 90)
    return () => clearTimeout(t)
  }, [n, ready])
  return (
    <section className="hero"><div className="container"><div className="hero-grid">
      <TerminalWindow title="harshitaa-zsh">
        <video className="mac-portrait" src={asset('assets/ha-ascii-art.mp4')} autoPlay={!still} controls={still} muted loop playsInline />
      </TerminalWindow>
      <div className="hero-content">
        <h1 className="hero-heading" aria-label={full}>{full.slice(0, Math.min(n, accent))}<span className="accent">{full.slice(accent, n)}</span><span className="hero-cursor" aria-hidden="true">|</span></h1>
        <p className="hero-subtitle">Cybersecurity Engineer · Certified Ethical Hacker</p>
        <p className="hero-intro">I like building products and tools that make technology safer. At the same time, also figuring out how to break and fix systems ethically.</p>
        <p className="hero-intro">Outside of work, I like to explore places, make art, show up for events, be part of communities, record and picture things that seem interesting and inspire me.</p>
        <div className="hero-links">
          <a className="link-btn" href="https://github.com/imharshitaa">GitHub</a>
          <a className="link-btn" href="https://www.linkedin.com/in/harshitaa-ashish-85767621a/">LinkedIn</a>
          <a className="link-btn" href="mailto:harshitaa729@gmail.com">Contact</a>
          <button type="button" className="link-btn" onClick={onAbout}>About</button>
        </div>
      </div>
    </div></div></section>
  )
}
