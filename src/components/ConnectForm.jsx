import { useState } from 'react'
import { profile } from '../data/site.js'

const topics = ['Graduate role', 'Project', 'Collaboration', 'Other']

const empty = {
  name: '',
  reply: '',
  topic: topics[0],
  message: '',
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export default function ConnectForm({ idPrefix = 'connect' }) {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  function update(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function validate() {
    const next = {}
    if (!form.name.trim()) next.name = 'Add your name.'
    if (!isEmail(form.reply.trim())) next.reply = 'Add a reply email.'
    if (form.message.trim().length < 12) next.message = 'Write a short message.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function onSubmit(event) {
    event.preventDefault()
    if (!validate()) return

    const subject = encodeURIComponent(`${form.topic} · ${form.name.trim()}`)
    const body = encodeURIComponent(
      `${form.message.trim()}\n\nFrom: ${form.name.trim()}\nReply: ${form.reply.trim()}`,
    )
    window.location.assign(`mailto:${profile.email}?subject=${subject}&body=${body}`)
    setSent(true)
  }

  if (sent) {
    return (
      <div className="connect-sent" role="status">
        <p className="eyebrow">Channel open</p>
        <h2>Message ready.</h2>
        <p>
          Your mail app should open with the note filled in. Send it from there,
          or write another message.
        </p>
        <button
          type="button"
          className="btn"
          onClick={() => {
            setForm(empty)
            setErrors({})
            setSent(false)
          }}
        >
          Write another
        </button>
      </div>
    )
  }

  return (
    <form className="connect-form" onSubmit={onSubmit} noValidate>
      <div className="connect-grid">
        <label htmlFor={`${idPrefix}-name`}>
          <span>Name</span>
          <input
            id={`${idPrefix}-name`}
            name="name"
            value={form.name}
            onChange={update}
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name ? <span className="connect-error">{errors.name}</span> : null}
        </label>
        <label htmlFor={`${idPrefix}-reply`}>
          <span>Reply email</span>
          <input
            id={`${idPrefix}-reply`}
            name="reply"
            type="email"
            value={form.reply}
            onChange={update}
            autoComplete="email"
            placeholder="name@company.com"
            aria-invalid={Boolean(errors.reply)}
          />
          {errors.reply ? <span className="connect-error">{errors.reply}</span> : null}
        </label>
      </div>

      <fieldset className="connect-topics">
        <legend>Topic</legend>
        <div className="concept-row">
          {topics.map((topic) => (
            <label key={topic} className={form.topic === topic ? 'chip active' : 'chip'}>
              <input
                type="radio"
                name="topic"
                value={topic}
                checked={form.topic === topic}
                onChange={update}
              />
              {topic}
            </label>
          ))}
        </div>
      </fieldset>

      <label htmlFor={`${idPrefix}-message`}>
        <span>Message</span>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows="5"
          value={form.message}
          onChange={update}
          placeholder="A role, a project, or a question."
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message ? <span className="connect-error">{errors.message}</span> : null}
      </label>

      <div className="connect-actions">
        <button className="btn primary" type="submit">
          Send message
        </button>
        <p>This opens your mail app with the note filled in.</p>
      </div>
    </form>
  )
}
