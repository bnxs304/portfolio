export default function Teamwork({ item }) {
  return (
    <div className="teamwork-copy">
      <p className="teamwork-role">
        <strong>{item.title}</strong>
        <span>{item.role}</span>
      </p>
      <p>{item.lead}</p>
      <ul>
        {item.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </div>
  )
}
