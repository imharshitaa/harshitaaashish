import { useReducedMotion } from 'motion/react'
import TerminalWindow from '../components/TerminalWindow'
import { asset } from '../content'

export default function Hero() {
  const still = useReducedMotion()
  return (
    <header className="hero" id="top">
      <TerminalWindow title="harshitaa-zsh">
        <video src={asset('assets/ha-ascii-art.mp4')} autoPlay={!still} controls={!!still} muted loop playsInline aria-label="Animated ASCII portrait of Harshitaa" />
      </TerminalWindow>
      <div>
        <h1>&gt;_ Hey! I’m harshitaa</h1>
        <p className="identity">Cybersecurity Engineer · AI Security · Certified Ethical Hacker</p>
        <p>I build products and tools that make technology safer, and figure out how to break and fix systems ethically. Away from the terminal I make art, explore places and show up for communities.</p>
        <p className="links"><a href="https://github.com/imharshitaa">GitHub</a><a href="https://www.linkedin.com/in/harshitaa-ashish-85767621a/">LinkedIn</a><a href="#contact">Contact</a><a href="#about">About</a></p>
      </div>
    </header>
  )
}
