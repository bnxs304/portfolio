import { Link } from 'react-router-dom'
import ConnectForm from '../components/ConnectForm.jsx'
import HoloPanel from '../components/HoloPanel.jsx'
import Icon from '../components/Icons.jsx'
import PageIntro from '../components/PageIntro.jsx'
import { profile } from '../data/site.js'

const channels = [
  {
    label: 'CV',
    href: profile.cv,
    download: 'Bianca-Miller-CV.pdf',
    icon: 'cv',
  },
  {
    label: 'LinkedIn',
    href: profile.linkedin,
    icon: 'linkedin',
    external: true,
  },
  {
    label: 'GitHub',
    href: profile.github,
    icon: 'github',
    external: true,
  },
]

export default function Contact() {
  return (
    <section className="section page contact">
      <PageIntro
        eyebrow="Contact"
        title="If you are hiring a graduate engineer, I would like to talk."
        lede="Use the connect form for a role, a project, or a question. You can also download my CV, or look through LinkedIn and GitHub."
        status={profile.location}
      />

      <div className="contact-layout">
        <HoloPanel className="contact-form-panel" label="Connect" status="Form">
          <ConnectForm idPrefix="contact-connect" />
        </HoloPanel>

        <HoloPanel className="contact-side" label="Also" status="Links">
          <ul className="contact-links">
            {channels.map((channel) => (
              <li key={channel.label}>
                <a
                  className="icon-text"
                  href={channel.href}
                  download={channel.download}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noreferrer' : undefined}
                >
                  <Icon name={channel.icon} />
                  {channel.label}
                </a>
              </li>
            ))}
            <li>
              <a className="icon-text" href="https://www.fanxcharms.com" target="_blank" rel="noreferrer">
                Fan X Charms
                <Icon name="external" />
              </a>
            </li>
            <li>
              <a className="icon-text" href="https://www.theaniarchive.com" target="_blank" rel="noreferrer">
                AniArchive
                <Icon name="external" />
              </a>
            </li>
            <li>
              <Link to="/recruiter">Recruiter profile</Link>
            </li>
          </ul>
        </HoloPanel>
      </div>
    </section>
  )
}
