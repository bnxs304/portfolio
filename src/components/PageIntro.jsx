export default function PageIntro({ eyebrow, title, lede, status = 'Scan', children, className = '' }) {
  return (
    <header className={['page-intro', 'holo-panel', className].filter(Boolean).join(' ')}>
      <span className="holo-scan" aria-hidden="true" />
      <span className="holo-sheen" aria-hidden="true" />
      <div className="holo-bar">
        <span className="holo-bar-label">
          <span className="holo-led" aria-hidden="true" />
          {eyebrow}
        </span>
        <span className="holo-bar-status">{status}</span>
      </div>
      <h1>{title}</h1>
      {lede ? <p className="lede">{lede}</p> : null}
      {children}
    </header>
  )
}
