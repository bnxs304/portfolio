export default function Architecture({ steps }) {
  if (!steps?.length) return null

  return (
    <ol className="architecture">
      {steps.map((step, index) => (
        <li key={step.label}>
          <p className="eyebrow">0{index + 1}</p>
          <h3>{step.label}</h3>
          <p>{step.detail}</p>
        </li>
      ))}
    </ol>
  )
}
