import Icon from './Icons.jsx'

export default function IconLink({
  href,
  icon,
  label,
  className = '',
  download,
  external = false,
}) {
  return (
    <a
      className={className}
      href={href}
      download={download}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
    >
      <Icon name={icon} />
      <span>{label}</span>
    </a>
  )
}
