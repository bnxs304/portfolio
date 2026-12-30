import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import HoloPanel from '../components/HoloPanel.jsx'
import Icon from '../components/Icons.jsx'
import PageIntro from '../components/PageIntro.jsx'
import SkillTag from '../components/SkillTag.jsx'
import Teamwork from '../components/Teamwork.jsx'
import Terminal from '../components/Terminal.jsx'
import Timeline from '../components/Timeline.jsx'
import {
  education,
  flagshipProjects,
  githubRepos,
  profile,
  skillNodes,
  teamwork,
  timeline,
} from '../data/site.js'

const jumps = [
  { href: '#education', label: 'Education' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#timeline', label: 'Timeline' },
  { href: '#contact', label: 'Contact' },
]

export default function Recruiter() {
  const [repos, setRepos] = useState(githubRepos)

  useEffect(() => {
    let cancelled = false
    fetch('https://api.github.com/users/bnxs304/repos?sort=updated')
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data) => {
        if (cancelled || !Array.isArray(data)) return
        setRepos(
          data.map((repo) => {
            const local = githubRepos.find((item) => item.name === repo.name)
            return {
              name: repo.name,
              url: repo.html_url,
              summary: local?.summary || repo.description || 'Public repository',
              updated: repo.pushed_at,
            }
          }),
        )
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <article className="section page recruiter">
      <PageIntro
        eyebrow="Recruiter profile"
        title={profile.name}
        lede={profile.summary}
        status={profile.availability}
      >
        <p className="recruiter-role">
          {profile.role} · {profile.location}
        </p>
        <div className="hero-actions">
          <a className="btn primary" href={profile.cv} download="Bianca-Miller-CV.pdf">
            <Icon name="cv" />
            Download CV
          </a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
            <Icon name="linkedin" />
            LinkedIn
          </a>
          <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
            <Icon name="github" />
            GitHub
          </a>
          <Link className="btn" to="/contact">
            Connect
          </Link>
        </div>
      </PageIntro>

      <nav className="page-jump" aria-label="Profile sections">
        {jumps.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="recruiter-layout">
        <div className="recruiter-col">
          <HoloPanel id="education" label="Education" status="Study">
            <ul className="plain-list">
              {education.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <span>
                    {item.place}. {item.detail}
                  </span>
                </li>
              ))}
            </ul>
          </HoloPanel>

          <HoloPanel id="skills" label="Skills" status="Tools">
            <ul className="tags">
              {skillNodes.map((skill) => (
                <li key={skill.id}>
                  <SkillTag label={skill.label} />
                </li>
              ))}
            </ul>
          </HoloPanel>

          <HoloPanel label="Teamwork" status="Team">
            <Teamwork item={teamwork} />
          </HoloPanel>

          <HoloPanel id="contact" label="Contact" status="Reach">
            <p>
              Based in {profile.location}. Use the{' '}
              <Link to="/contact">connect form</Link> for a role or a question.
            </p>
          </HoloPanel>
        </div>

        <div className="recruiter-col">
          <HoloPanel id="projects" label="Flagship projects" status="Live and tested">
            <div className="recruiter-projects">
              {flagshipProjects.map((project) => (
                <article key={project.slug}>
                  <p className="eyebrow">{project.kicker}</p>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <ul className="tags">
                    {project.stack.map((item) => (
                      <li key={item}>
                        <SkillTag label={item} />
                      </li>
                    ))}
                  </ul>
                  <p className="recruiter-links">
                    <Link to={`/work/${project.slug}`}>Case study</Link>
                    {project.live ? (
                      <a className="icon-text" href={project.live} target="_blank" rel="noreferrer">
                        Live demo
                        <Icon name="external" />
                      </a>
                    ) : null}
                    {project.repo ? (
                      <a className="icon-text" href={project.repo} target="_blank" rel="noreferrer">
                        <Icon name="github" />
                        Code
                      </a>
                    ) : null}
                  </p>
                </article>
              ))}
            </div>
          </HoloPanel>

          <HoloPanel label="GitHub" status="Public">
            <ul className="plain-list">
              {repos.map((repo) => (
                <li key={repo.url}>
                  <a className="icon-text" href={repo.url} target="_blank" rel="noreferrer">
                    <Icon name="github" />
                    {repo.name}
                  </a>
                  <span>{repo.summary}</span>
                </li>
              ))}
            </ul>
          </HoloPanel>

          <HoloPanel id="timeline" label="Timeline" status="Path">
            <Timeline items={timeline} />
          </HoloPanel>
        </div>
      </div>

      <Terminal />
    </article>
  )
}
