import { Link, Navigate, useParams } from 'react-router-dom'
import Architecture from '../components/Architecture.jsx'
import DecisionLog from '../components/DecisionLog.jsx'
import HoloPanel from '../components/HoloPanel.jsx'
import Icon from '../components/Icons.jsx'
import PageIntro from '../components/PageIntro.jsx'
import SkillTag from '../components/SkillTag.jsx'
import { getProject, projects } from '../data/site.js'

export default function Project() {
  const { slug } = useParams()
  const project = getProject(slug)

  if (!project) {
    return <Navigate to="/work" replace />
  }

  const index = projects.findIndex((item) => item.slug === slug)
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="section page case">
      <PageIntro
        eyebrow={`${project.kicker} · ${project.year}`}
        title={project.title}
        lede={project.summary}
        status={project.live ? 'Live' : 'Case study'}
      />

      <div className="case-layout">
        <HoloPanel className="case-facts" label="At a glance" status={project.year}>
          <div className="case-meta">
            <div>
              <h2>Role</h2>
              <p>{project.role}</p>
            </div>
            <div>
              <h2>Stack</h2>
              <ul className="tags">
                {project.stack.map((item) => (
                  <li key={item}>
                    <SkillTag label={item} />
                  </li>
                ))}
              </ul>
            </div>
            {project.live ? (
              <div>
                <h2>Live</h2>
                <p>
                  <a className="icon-text" href={project.live} target="_blank" rel="noreferrer">
                    {project.live.replace('https://', '')}
                    <Icon name="external" />
                  </a>
                </p>
              </div>
            ) : null}
            {project.repo ? (
              <div>
                <h2>Code</h2>
                <p>
                  <a className="icon-text" href={project.repo} target="_blank" rel="noreferrer">
                    <Icon name="github" />
                    GitHub repository
                  </a>
                </p>
              </div>
            ) : null}
          </div>
        </HoloPanel>

        <div className="gallery">
          {project.gallery.map((image, imageIndex) => (
            <figure key={image.src} className="holo-panel">
              <img
                src={image.src}
                alt={image.alt}
                loading={imageIndex === 0 ? 'eager' : 'lazy'}
                className={project.coverFit === 'contain' ? 'contain' : undefined}
              />
            </figure>
          ))}
        </div>
      </div>

      <div className="case-body">
        <HoloPanel label="The problem" status="Need">
          <p>{project.problem}</p>
        </HoloPanel>
        <HoloPanel label="What I built" status="Build">
          <ul>
            {project.built.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </HoloPanel>
        {project.architecture ? (
          <HoloPanel label="Architecture" status="System">
            <Architecture steps={project.architecture} />
          </HoloPanel>
        ) : null}
        <HoloPanel label="Connected skills and concepts" status="Map">
          <ul className="tags">
            {[...project.stack, ...project.concepts].map((item) => (
              <li key={item}>
                {project.stack.includes(item) ? <SkillTag label={item} /> : item}
              </li>
            ))}
          </ul>
          <p>
            <Link to={`/constellation?focus=${project.slug}`}>
              See this project in the constellation
            </Link>
          </p>
        </HoloPanel>
        <HoloPanel label="A decision that mattered" status="Choice">
          <p>{project.decision}</p>
        </HoloPanel>
        <DecisionLog entries={project.log} />
        {project.testing ? (
          <HoloPanel label="Testing evidence" status="Checks">
            <ul>
              {project.testing.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </HoloPanel>
        ) : null}
        <HoloPanel label="Result" status="Outcome">
          <p>{project.result}</p>
        </HoloPanel>
        {project.note ? (
          <HoloPanel label="Current status" status="Now">
            <p>{project.note}</p>
          </HoloPanel>
        ) : null}
      </div>

      <div className="case-nav">
        <Link to="/work">Back to work</Link>
        <Link to={`/work/${next.slug}`}>Next: {next.title}</Link>
      </div>
    </article>
  )
}
