import { Link } from 'react-router-dom'
import SkillIcon from './SkillIcon.jsx'

export default function SkillTag({ label, to }) {
  const content = (
    <>
      <SkillIcon name={label} />
      <span>{label}</span>
    </>
  )

  if (to) {
    return (
      <Link className="skill-tag" to={to}>
        {content}
      </Link>
    )
  }

  return <span className="skill-tag">{content}</span>
}
