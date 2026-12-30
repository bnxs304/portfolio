export default function DecisionLog({ entries }) {
  if (!entries?.length) return null

  return (
    <section className="decision-log holo-panel">
      <div className="holo-bar">
        <span className="holo-bar-label">Engineering decisions I made</span>
        <span className="holo-bar-status">Log</span>
      </div>
      <dl>
        {entries.map((entry) => (
          <div key={entry.q}>
            <dt>{entry.q}</dt>
            <dd>{entry.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
