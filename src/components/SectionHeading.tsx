export default function SectionHeading({ title }: { title: string }) {
  return <h2 className="section-title">{title.charAt(0).toUpperCase() + title.slice(1)}</h2>
}
