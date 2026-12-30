export default function HoloPanel({
  as: Tag = 'section',
  label,
  status,
  className = '',
  children,
  ...props
}) {
  return (
    <Tag className={['holo-panel', className].filter(Boolean).join(' ')} {...props}>
      <span className="holo-scan" aria-hidden="true" />
      <span className="holo-sheen" aria-hidden="true" />
      {label || status ? (
        <div className="holo-bar">
          <span className="holo-bar-label">
            <span className="holo-led" aria-hidden="true" />
            {label}
          </span>
          {status ? <span className="holo-bar-status">{status}</span> : null}
        </div>
      ) : null}
      {children}
    </Tag>
  )
}
