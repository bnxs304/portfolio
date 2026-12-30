import { Link } from 'react-router-dom'
import HoloPanel from '../components/HoloPanel.jsx'
import PageIntro from '../components/PageIntro.jsx'
import SkillTag from '../components/SkillTag.jsx'
import { featuredProjects, supportingProjects } from '../data/site.js'

function ProjectList({ items }) {
  return (
    <div className="work-list">
      {items.map((project) => (
        <Link className="work-row holo-panel" key={project.slug} to={`/work/${project.slug}`}>
          <img
            src={project.cover}
            alt=""
            loading="lazy"
            className={project.coverFit === 'contain' ? 'contain' : undefined}
          />
          <div>
            <p className="eyebrow">
              {project.kicker} · {project.year}
            </p>
            <h2>{project.title}</h2>
            <p>{project.summary}</p>
            <ul className="tags">
              {project.stack.map((item) => (
                <li key={item}>
                  <SkillTag label={item} />
                </li>
              ))}
            </ul>
            {project.live ? <p className="live-note">Live demo available</p> : null}
          </div>
        </Link>
      ))}
    </div>
  )
}

export default function Work() {
  return (
    <section className="section page">
      <PageIntro
        eyebrow="Work"
        title="Selected work."
        lede="Live products first, then coursework and experiments."
        status="Case studies"
      />
      <HoloPanel className="work-group" label="Flagship and featured" status={`${featuredProjects.length} projects`}>
        <ProjectList items={featuredProjects} />
      </HoloPanel>
      <HoloPanel className="work-group" label="Coursework and experiments" status={`${supportingProjects.length} projects`}>
        <ProjectList items={supportingProjects} />
      </HoloPanel>
    </section>
  )
}
