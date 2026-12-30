import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import SkillIcon from './SkillIcon.jsx'
import SkillTag from './SkillTag.jsx'
import {
  conceptNodes,
  featuredProjects,
  getProject,
  projects,
  skillNodes,
} from '../data/site.js'

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

function polar(cx, cy, radius, angle) {
  return {
    x: cx + radius * Math.cos(angle),
    y: cy + radius * Math.sin(angle),
  }
}

function placeRing(items, cx, cy, radius, offset = -Math.PI / 2) {
  return items.map((item, index) => {
    const angle = offset + (index / Math.max(items.length, 1)) * Math.PI * 2
    return { ...item, ...polar(cx, cy, radius, angle) }
  })
}

export default function Constellation({ compact = false }) {
  const [params, setParams] = useSearchParams()
  const [active, setActive] = useState(params.get('focus'))
  const visibleProjects = compact ? featuredProjects : projects
  const visibleSkills = compact
    ? skillNodes.filter((skill) =>
        skill.projects.some((slug) => visibleProjects.some((project) => project.slug === slug)),
      )
    : skillNodes

  const cx = 500
  const cy = compact ? 240 : 300
  const height = compact ? 480 : 600

  const projectNodes = useMemo(
    () =>
      placeRing(
        visibleProjects.map((project) => ({
          id: project.slug,
          label: project.title,
          kind: 'project',
        })),
        cx,
        cy,
        compact ? 108 : 142,
      ),
    [compact, cy, visibleProjects],
  )

  const skillLayout = useMemo(
    () => placeRing(visibleSkills, cx, cy, compact ? 200 : 258),
    [compact, cy, visibleSkills],
  )

  const selectedProject = projects.find((project) => project.slug === active)
  const selectedSkill = skillNodes.find((node) => node.id === active)
  const selectedConcept = conceptNodes.find((node) => node.id === active)

  const relatedProjects = selectedProject
    ? [selectedProject.slug]
    : selectedSkill
      ? selectedSkill.projects
      : selectedConcept
        ? selectedConcept.projects
        : visibleProjects.map((project) => project.slug)

  const relatedSkills = selectedProject
    ? selectedProject.stack.map(slugify)
    : selectedSkill
      ? [selectedSkill.id]
      : selectedConcept
        ? skillNodes
            .filter((skill) =>
              skill.projects.some((slug) => selectedConcept.projects.includes(slug)),
            )
            .map((skill) => skill.id)
        : visibleSkills.map((skill) => skill.id)

  function choose(id) {
    const next = active === id ? null : id
    setActive(next)
    if (!compact) {
      if (next) setParams({ focus: next })
      else setParams({})
    }
  }

  function clear() {
    setActive(null)
    if (!compact) setParams({})
  }

  const links = projectNodes.flatMap((project) => {
    const full = getProject(project.id)
    return full.stack.map((label) => {
      const skill = skillLayout.find((node) => node.id === slugify(label))
      return skill ? { from: project, to: skill, key: `${project.id}-${skill.id}` } : null
    })
  }).filter(Boolean)

  return (
    <div className={compact ? 'constellation compact' : 'constellation'}>
      <div className={active ? 'constellation-stage has-active' : 'constellation-stage'}>
        <div className="universe-hud" aria-hidden="true">
          <span>MAP · LINK</span>
          <span>{active || 'STANDBY'}</span>
        </div>
        <span className="universe-scan" aria-hidden="true" />
        <svg
          viewBox={`0 0 1000 ${height}`}
          role="img"
          aria-label="Engineering constellation linking projects to technologies"
        >
          <circle className="orbit-glow" cx={cx} cy={cy} r={compact ? 108 : 142} />
          <circle className="orbit" cx={cx} cy={cy} r={compact ? 108 : 142} />
          <circle className="orbit-glow" cx={cx} cy={cy} r={compact ? 200 : 258} />
          <circle className="orbit" cx={cx} cy={cy} r={compact ? 200 : 258} />
          <circle className="map-core" cx={cx} cy={cy} r="28" />
          {links.map((link) => {
            const lit =
              relatedProjects.includes(link.from.id) && relatedSkills.includes(link.to.id)
            return (
              <line
                key={link.key}
                className={lit ? 'link lit' : 'link'}
                x1={link.from.x}
                y1={link.from.y}
                x2={link.to.x}
                y2={link.to.y}
              />
            )
          })}
        </svg>

        <button
          type="button"
          className={!active ? 'node core active' : 'node core'}
          style={{ left: '50%', top: `${(cy / height) * 100}%` }}
          onClick={clear}
        >
          Bianca
        </button>

        {projectNodes.map((node) => (
          <button
            key={node.id}
            type="button"
            className={[
              'node project',
              active === node.id ? 'active' : '',
              relatedProjects.includes(node.id) ? 'related' : 'dim',
            ].join(' ')}
            style={{
              left: `${node.x / 10}%`,
              top: `${(node.y / height) * 100}%`,
            }}
            onClick={() => choose(node.id)}
          >
            {node.label}
          </button>
        ))}

        {skillLayout.map((node) => (
          <button
            key={node.id}
            type="button"
            className={[
              'node skill',
              node.x < cx ? 'label-left' : '',
              active === node.id ? 'active' : '',
              relatedSkills.includes(node.id) ? 'related' : 'dim',
            ].join(' ')}
            style={{
              left: `${node.x / 10}%`,
              top: `${(node.y / height) * 100}%`,
            }}
            onClick={() => choose(node.id)}
            aria-label={node.label}
            title={node.label}
          >
            <SkillIcon name={node.label} />
            <span>{node.label}</span>
          </button>
        ))}
      </div>

      <div className="constellation-mobile">
        <p className="eyebrow">Projects</p>
        <div className="concept-row">
          {visibleProjects.map((project) => (
            <button
              key={project.slug}
              type="button"
              className={active === project.slug ? 'chip active' : 'chip'}
              onClick={() => choose(project.slug)}
            >
              {project.title}
            </button>
          ))}
        </div>
        <p className="eyebrow">Technologies</p>
        <div className="concept-row">
          {visibleSkills.map((skill) => (
            <button
              key={skill.id}
              type="button"
              className={active === skill.id ? 'chip active' : 'chip'}
              onClick={() => choose(skill.id)}
            >
              <SkillIcon name={skill.label} />
              {skill.label}
            </button>
          ))}
        </div>
      </div>

      <aside className="constellation-panel holo-panel">
        {!active ? (
          <>
            <p className="eyebrow">Engineering constellation</p>
            <h2>Every skill connects to a real project.</h2>
            <p>
              Select a project or technology. The map shows how the work fits
              together, then you can open the case study.
            </p>
            {compact ? (
              <Link className="btn" to="/constellation">
                Open the full map
              </Link>
            ) : null}
          </>
        ) : null}

        {selectedProject ? (
          <>
            <p className="eyebrow">{selectedProject.kicker}</p>
            <h2>{selectedProject.title}</h2>
            <p>{selectedProject.summary}</p>
            <ul className="tags">
              {[...selectedProject.stack, ...selectedProject.concepts].map((item) => (
                <li key={item}>
                  {selectedProject.stack.includes(item) ? <SkillTag label={item} /> : item}
                </li>
              ))}
            </ul>
            <Link className="btn primary" to={`/work/${selectedProject.slug}`}>
              Open case study
            </Link>
          </>
        ) : null}

        {selectedSkill || selectedConcept ? (
          <>
            <p className="eyebrow">{selectedSkill ? 'Technology' : 'Concept'}</p>
            <h2>{(selectedSkill || selectedConcept).label}</h2>
            <p>
              Connected to {(selectedSkill || selectedConcept).projects.length}{' '}
              {(selectedSkill || selectedConcept).projects.length === 1
                ? 'project'
                : 'projects'}
              .
            </p>
            <ul className="constellation-links">
              {(selectedSkill || selectedConcept).projects.map((slug) => {
                const project = getProject(slug)
                return (
                  <li key={slug}>
                    <Link to={`/work/${slug}`}>{project.title}</Link>
                  </li>
                )
              })}
            </ul>
          </>
        ) : null}
      </aside>

      {!compact ? (
        <div className="concept-row">
          {conceptNodes.map((concept) => (
            <button
              key={concept.id}
              type="button"
              className={active === concept.id ? 'chip active' : 'chip'}
              onClick={() => choose(concept.id)}
            >
              {concept.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
