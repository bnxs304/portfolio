export default function Timeline({ items }) {
  return (
    <ol className="timeline-rail">
      {items.map((item, index) => (
        <li key={item.year} className={index === items.length - 1 ? 'current' : undefined}>
          <span className="timeline-node" aria-hidden="true">
            <span className="timeline-core" />
          </span>
          <article className="timeline-card">
            <p className="timeline-year">{item.year}</p>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        </li>
      ))}
    </ol>
  )
}
