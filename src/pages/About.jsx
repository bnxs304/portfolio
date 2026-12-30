import { Link } from 'react-router-dom'
import HoloPanel from '../components/HoloPanel.jsx'
import PageIntro from '../components/PageIntro.jsx'
import SkillTag from '../components/SkillTag.jsx'
import Teamwork from '../components/Teamwork.jsx'
import Timeline from '../components/Timeline.jsx'
import { education, profile, skillNodes, teamwork, timeline } from '../data/site.js'

export default function About() {
  return (
    <section className="section page about">
      <PageIntro
        eyebrow="About"
        title="A software engineer who finishes the path from idea to a working product."
        lede={profile.summary}
        status={profile.location}
      />

      <div className="about-grid">
        <HoloPanel label="How I work" status="Method">
          <p>
            I start with the user and the constraint, then build the smallest
            complete path: screens, data, and the rules that keep the system
            honest. I care about clear flows, maintainable code, and work that
            can be opened, tested, and explained.
          </p>
        </HoloPanel>
        <HoloPanel label="Looking for" status="Roles">
          <p>
            Graduate software engineering and full-stack roles in the UK, including
            hybrid and remote teams. I am especially interested in product
            engineering where interface, backend, and reliability meet.
          </p>
        </HoloPanel>
        <HoloPanel label="Education" status="Study">
          {education.map((item) => (
            <p key={item.title}>
              <strong>{item.title}.</strong> {item.place}. {item.detail}
            </p>
          ))}
        </HoloPanel>
        <HoloPanel label="Teamwork" status="Team">
          <Teamwork item={teamwork} />
        </HoloPanel>
        <HoloPanel label="Skills" status="Tools">
          <ul className="tags">
            {skillNodes.map((skill) => (
              <li key={skill.id}>
                <SkillTag label={skill.label} to={`/constellation?focus=${skill.id}`} />
              </li>
            ))}
          </ul>
        </HoloPanel>
        <HoloPanel label="Find me" status="Contact">
          <p>
            Based in {profile.location}. Use the{' '}
            <Link to="/contact">connect form</Link>, or open{' '}
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            ,{' '}
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            , my{' '}
            <a href={profile.cv} download="Bianca-Miller-CV.pdf">
              CV
            </a>
            , or the{' '}
            <Link to="/recruiter">recruiter profile</Link>.
          </p>
        </HoloPanel>
      </div>

      <HoloPanel className="timeline-block" label="Timeline" status="Path">
        <Timeline items={timeline} />
      </HoloPanel>
    </section>
  )
}
