import type { ReactNode } from 'react'
export default function TerminalWindow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="portrait-frame"><div className="mac-window">
      <div className="mac-titlebar">
        <div className="mac-window-controls" aria-hidden="true"><span className="mac-dot mac-dot-close" /><span className="mac-dot mac-dot-minimize" /><span className="mac-dot mac-dot-expand" /></div>
        <span className="mac-window-title">{title}</span><span className="mac-titlebar-spacer" />
      </div>
      <div className="mac-image-wrap">{children}</div>
    </div></div>
  )
}
