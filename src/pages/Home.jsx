import { Link } from 'react-router-dom'
import ConnectForm from '../components/ConnectForm.jsx'
import HoloPanel from '../components/HoloPanel.jsx'
import Icon from '../components/Icons.jsx'
import StackGame from '../components/StackGame.jsx'
import Timeline from '../components/Timeline.jsx'
import UniverseScene from '../components/UniverseScene.jsx'
import { flagshipProjects, profile, timeline } from '../data/site.js'

export default function Home() {
  return (
    <>
      <section className="arrival">
        <div className="arrival-copy holo-panel">
          <span className="holo-scan" aria-hidden="true" />
          <span className="holo-sheen" aria-hidden="true" />
          <p className="eyebrow">{profile.role}</p>
          <h1>
            {profile.name}
            <span>Full-stack graduate engineer. Live products people can use.</span>
          </h1>
          <p className="lede">{profile.intro}</p>
          <div className="hero-actions">
            <Link className="btn primary" to="/recruiter">
              Recruiter profile
            </Link>
            <a className="btn" href={profile.cv} download="Bianca-Miller-CV.pdf">
              <Icon name="cv" />
              View CV
            </a>
            <Link className="btn" to="/work">
              View work
            </Link>
            <a className="btn" href="#connect">
              Connect
            </a>
          </div>
        </div>
        <UniverseScene mode="hero" />
      </section>

      <section className="section" id="work">
        <div className="section-head">
          <h2>Flagship projects</h2>
          <Link to="/work">All projects</Link>
        </div>
        <div className="project-grid three">
          {flagshipProjects.map((project) => (
            <Link className="project-card holo-panel" key={project.slug} to={`/work/${project.slug}`}>
              <span className="holo-sheen" aria-hidden="true" />
              <div className="project-media">
                <img
                  src={project.cover}
                  alt=""
                  loading="lazy"
                  className={project.coverFit === 'contain' ? 'contain' : undefined}
                />
              </div>
              <div className="project-copy">
                <p className="eyebrow">{project.kicker}</p>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <ul className="project-stack">
                  {project.stack.slice(0, 4).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section home-timeline" id="timeline">
        <div className="section-head">
          <h2>Timeline</h2>
        </div>
        <Timeline items={timeline} />
      </section>

      <section className="section home-stack" id="stack">
        <div className="section-head">
          <h2>Stack</h2>
          <Link to="/stack">Open Stack</Link>
        </div>
        <StackGame embedded />
      </section>

      <section className="section home-connect" id="connect">
        <div className="section-head">
          <h2>Send a note.</h2>
        </div>
        <HoloPanel className="contact-form-panel" label="Connect" status="Form">
          <ConnectForm idPrefix="home-connect" />
        </HoloPanel>
      </section>
    </>
  )
}
