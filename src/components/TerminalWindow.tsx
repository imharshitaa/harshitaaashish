import type { ReactNode } from 'react'
export default function TerminalWindow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <figure className="terminal">
      <div className="titlebar"><i /><i /><i /><span>{title}</span></div>
      <div className="screen">{children}</div>
      <figcaption>harshitaa@portfolio ~ % ./portrait<b className="cursor" /></figcaption>
    </figure>
  )
}
