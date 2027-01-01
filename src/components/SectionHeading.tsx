export default function SectionHeading({ title, note }: { title: string; note?: string }) {
  return <header className="heading"><h2>{title}</h2>{note && <p>{note}</p>}</header>
}
