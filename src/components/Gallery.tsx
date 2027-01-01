import { asset } from '../content'
export type Item = { title: string; file: string; caption?: string }
export default function Gallery({ items }: { items: Item[] }) {
  return (
    <div className="gallery" tabIndex={0} aria-label="Creative work, scroll sideways">
      {items.map(i => {
        const src = asset(`assets/eca/${i.file}`)
        return <figure key={i.file}>{i.file.endsWith('.mp4') ? <video src={src} controls playsInline /> : <img src={src} alt={i.title} loading="lazy" />}<figcaption><b>{i.title}</b> {i.caption}</figcaption></figure>
      })}
    </div>
  )
}
