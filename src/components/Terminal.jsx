import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { profile } from '../data/site.js'

const help = [
  'help          show commands',
  'about         professional summary',
  'work          open flagship projects',
  'cv            download CV',
  'github        open GitHub',
  'linkedin      open LinkedIn',
  'contact       open the connect form',
  'clear         clear the terminal',
]

export default function Terminal() {
  const navigate = useNavigate()
  const [value, setValue] = useState('')
  const [lines, setLines] = useState([
    'Recruiter terminal. Type help.',
    `${profile.name} · ${profile.role}`,
  ])

  function run(command) {
    const input = command.trim().toLowerCase()
    if (!input) return
    if (input === 'clear') {
      setLines([])
      return
    }

    const next = [`> ${command}`]
    if (input === 'help') next.push(...help)
    else if (input === 'about') next.push(profile.summary)
    else if (input === 'work') {
      next.push('Opening work.')
      navigate('/work')
    } else if (input === 'cv') {
      next.push('Downloading CV.')
      window.location.assign(profile.cv)
    } else if (input === 'github') {
      next.push(profile.github)
      window.open(profile.github, '_blank', 'noreferrer')
    } else if (input === 'linkedin') {
      next.push(profile.linkedin)
      window.open(profile.linkedin, '_blank', 'noreferrer')
    } else if (input === 'contact') {
      next.push('Opening the connect form.')
      navigate('/contact')
    }
    else next.push(`Unknown command: ${command}. Type help.`)

    setLines((current) => [...current, ...next])
  }

  return (
    <section className="terminal holo-panel" aria-label="Recruiter terminal">
      <div className="holo-bar">
        <span className="holo-bar-label">Optional terminal</span>
        <span className="holo-bar-status">Help</span>
      </div>
      <div className="terminal-screen" role="log" aria-live="polite">
        {lines.map((line, index) => (
          <p key={`${line}-${index}`}>{line}</p>
        ))}
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          run(value)
          setValue('')
        }}
      >
        <label htmlFor="terminal-input">Command</label>
        <input
          id="terminal-input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          autoComplete="off"
          spellCheck="false"
        />
      </form>
    </section>
  )
}
