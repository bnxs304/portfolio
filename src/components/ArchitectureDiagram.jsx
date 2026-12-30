export default function ArchitectureDiagram({ architecture }) {
  const layers = architecture.nodes.filter((node) => node.kind !== 'service')
  const services = architecture.nodes.filter((node) => node.kind === 'service')

  return (
    <div className="holo-diagram" aria-live="polite">
      <div className="holo-flow">
        {layers.map((node, index) => (
          <div key={node.id} className="holo-flow-item">
            <article className={`holo-node ${node.kind}`}>
              <p className="eyebrow">{node.kind === 'actor' ? 'Start' : node.kind === 'deploy' ? 'Runs on' : 'Layer'}</p>
              <h3>{node.label}</h3>
              <p>{node.detail}</p>
            </article>
            {index < layers.length - 1 ? <span className="holo-link" aria-hidden="true" /> : null}
          </div>
        ))}
      </div>
      {services.length ? (
        <div className="holo-services">
          <p className="eyebrow">Connected services</p>
          <div className="holo-service-row">
            {services.map((service) => (
              <article key={service.id} className="holo-node service">
                <h3>{service.label}</h3>
                <p>{service.detail}</p>
              </article>
            ))}
          </div>
        </div>
      ) : null}
      <p className="holo-summary">{architecture.summary}</p>
    </div>
  )
}
