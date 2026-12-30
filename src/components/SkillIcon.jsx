import { skillKey } from '../data/skillIcons.js'

const glyphs = {
  react: (
    <>
      <circle cx="12" cy="12" r="1.7" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9" ry="3.4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <ellipse cx="12" cy="12" rx="9" ry="3.4" fill="none" stroke="currentColor" strokeWidth="1.4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.4" fill="none" stroke="currentColor" strokeWidth="1.4" transform="rotate(120 12 12)" />
    </>
  ),
  vite: (
    <path fill="currentColor" d="M12.2 3.2 20.4 18.8 12 21.2 3.6 18.8 12.2 3.2Zm.2 4.3-4.6 9.4 4.3-1.1 4.2 1.1-3.9-9.4Z" />
  ),
  firebase: (
    <path fill="currentColor" d="M6.2 18.8 12 3.6l2.1 6.3 3.7-2.2-2.4 11.1H6.2Zm6.1-8.8 2.4 6.6H9.8l2.5-6.6Z" />
  ),
  firestore: (
    <>
      <path fill="currentColor" d="M6.4 18.6 12 4.2l1.8 5.4 3.2-1.9-2.1 11H6.4Z" />
      <path fill="none" stroke="currentColor" strokeWidth="1.4" d="M5.2 19.4h13.6" />
    </>
  ),
  express: (
    <>
      <rect x="3.5" y="6" width="17" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M7 12h10M14 9.2 17 12l-3 2.8" />
    </>
  ),
  stripe: (
    <path fill="currentColor" d="M7.2 9.1c0-1.3 1.1-1.9 2.8-1.9 1.9 0 3.8.6 5.3 1.5V5.2C13.8 4.4 12.1 4 10.1 4 6.4 4 4 5.9 4 9.2c0 5.2 7.2 4.4 7.2 6.6 0 1.4-1.2 1.9-3 1.9-2.1 0-4.2-.8-5.8-1.8v3.6c1.7.9 3.8 1.4 5.8 1.4 3.9 0 6.5-1.9 6.5-5.3 0-5.6-7.5-4.6-7.5-6.5Z" />
  ),
  'material-ui': (
    <>
      <path fill="currentColor" d="M4 7.2 12 3.5l8 3.7v3.1L12 6.6 4 10.3V7.2Z" />
      <path fill="currentColor" d="M4 12.1 12 8.4l8 3.7v3.1L12 11.5 4 15.2v-3.1Z" opacity="0.75" />
      <path fill="currentColor" d="M4 17 12 13.3 20 17v3.2L12 16.5 4 20.2V17Z" opacity="0.5" />
    </>
  ),
  python: (
    <>
      <path fill="currentColor" d="M11.8 3.5h3.4c2.3 0 3.8 1.4 3.8 3.6v2.6H12.2c-1.8 0-3.2 1.3-3.2 3.1v1.1H6.8C4.7 13.9 3.5 12.5 3.5 10.4V7.1c0-2.1 1.6-3.6 3.8-3.6h4.5Z" />
      <path fill="currentColor" d="M12.2 20.5H8.8c-2.3 0-3.8-1.4-3.8-3.6v-2.6h6.8c1.8 0 3.2-1.3 3.2-3.1v-1.1h2.2c2.1 0 3.3 1.4 3.3 3.5v3.3c0 2.1-1.6 3.6-3.8 3.6h-4.5Z" />
      <circle cx="9.2" cy="6.4" r="0.9" fill="#041018" />
      <circle cx="14.8" cy="17.6" r="0.9" fill="#041018" />
    </>
  ),
  flask: (
    <path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" d="M9 3.8h6M10.2 3.8v5.1L5.4 18.2A2 2 0 0 0 7.2 21h9.6a2 2 0 0 0 1.8-2.8L13.8 8.9V3.8" />
  ),
  sqlite: (
    <>
      <ellipse cx="12" cy="6.4" rx="7" ry="2.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M5 6.4v11.2c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6.4" />
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M5 12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6" />
    </>
  ),
  pytest: (
    <>
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M8 4.5h8M9.2 4.5v4.2L5.8 18.2A2 2 0 0 0 7.6 21h8.8a2 2 0 0 0 1.8-2.8L14.8 8.7V4.5" />
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="m9.2 14.2 1.8 1.8 3.8-4" />
    </>
  ),
  'owasp-zap': (
    <path fill="currentColor" d="M13.4 2.8 5.2 13.1h5.1L9.4 21.2l9.4-11.4h-5.3L13.4 2.8Z" />
  ),
  electron: (
    <>
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" fill="none" stroke="currentColor" strokeWidth="1.4" transform="rotate(70 12 12)" />
    </>
  ),
  nodejs: (
    <path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" d="M12 3.4 19.4 7.6v8.8L12 20.6 4.6 16.4V7.6L12 3.4Zm0 4.2v8.8" />
  ),
  html: (
    <path fill="currentColor" d="M5 3.8h14l-1.3 14.6L12 20.6 6.3 18.4 5 3.8Zm3.2 3.3.3 2.6h7.1l-.2 2.2H8.8l.3 2.6h5.8l-.3 2.4-2.6.8-2.6-.8-.2-1.6H6.8l.3 3.2 4.9 1.6 4.9-1.6.7-8.8H8.2Z" />
  ),
  css: (
    <path fill="currentColor" d="M5 3.8h14l-1.3 14.6L12 20.6 6.3 18.4 5 3.8Zm3.3 3.3.2 2.4h7.2l-.4 4.3-3.3 1-3.3-1-.2-1.8H6.9l.4 3.8 4.7 1.5 4.7-1.5.8-8.7H8.3Z" />
  ),
  javascript: (
    <>
      <rect x="3.6" y="3.6" width="16.8" height="16.8" rx="2.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path fill="currentColor" d="M10.2 16.8c.4.7 1 1.1 1.9 1.1 1 0 1.6-.5 1.6-1.3 0-.8-.5-1.1-1.7-1.6l-.6-.2c-1.7-.7-2.8-1.6-2.8-3.5 0-1.8 1.4-3.1 3.5-3.1 1.5 0 2.6.5 3.4 1.8l-1.8 1.2c-.4-.7-.8-1-1.6-1s-1.2.4-1.2 1c0 .7.4 1 1.5 1.4l.6.3c2 .8 3.1 1.7 3.1 3.7 0 2.1-1.6 3.3-3.8 3.3-2.1 0-3.5-1-4.2-2.4l2.1-1.1Z" />
    </>
  ),
  'user-testing': (
    <>
      <circle cx="9" cy="8.2" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M4.6 18.4c.4-2.6 2.2-4 4.4-4s4 1.4 4.4 4" />
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="m14.4 12.6 1.8 1.8 3.4-3.6" />
    </>
  ),
  dask: (
    <>
      <circle cx="7" cy="8" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17" cy="8" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="16.4" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path fill="none" stroke="currentColor" strokeWidth="1.5" d="M8.8 9.4 10.6 14.4M15.2 9.4 13.4 14.4M9.2 8h5.6" />
    </>
  ),
  pandas: (
    <>
      <rect x="5" y="4.2" width="3.2" height="15.6" rx="1" fill="currentColor" />
      <rect x="10.4" y="8.2" width="3.2" height="11.6" rx="1" fill="currentColor" opacity="0.75" />
      <rect x="15.8" y="6.2" width="3.2" height="13.6" rx="1" fill="currentColor" opacity="0.55" />
    </>
  ),
  sklearn: (
    <>
      <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M12 3.8v2.4M12 17.8v2.4M3.8 12h2.4M17.8 12h2.4M6.2 6.2l1.7 1.7M16.1 16.1l1.7 1.7M17.8 6.2l-1.7 1.7M7.9 16.1 6.2 17.8" />
    </>
  ),
  'html-css': (
    <>
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M8.2 7.2 4.6 12l3.6 4.8M15.8 7.2 19.4 12l-3.6 4.8" />
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="m13.2 6.4-2.4 11.2" />
    </>
  ),
  fastapi: (
    <path fill="currentColor" d="M13.2 3.2 6.4 13.1h4.4L9.6 20.8l8-11.2h-4.6L13.2 3.2Z" />
  ),
  postgresql: (
    <>
      <ellipse cx="12" cy="7" rx="6.4" ry="2.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M5.6 7v8.6c0 1.4 2.9 2.6 6.4 2.6s6.4-1.2 6.4-2.6V7" />
      <path fill="none" stroke="currentColor" strokeWidth="1.5" d="M15.8 11.2c1.8.4 3 1.6 2.4 3.2" />
    </>
  ),
  docker: (
    <>
      <path fill="currentColor" d="M4.2 12.2h2.3v2.2H4.2zm2.8 0h2.3v2.2H7zm2.8 0h2.3v2.2H9.8zm2.8 0h2.3v2.2h-2.3zM7 9.5h2.3v2.2H7zm2.8 0h2.3v2.2H9.8zm2.8 0h2.3v2.2h-2.3zm0-2.7h2.3V9h-2.3z" />
      <path fill="none" stroke="currentColor" strokeWidth="1.5" d="M3.6 15.2c1.2 2.6 4.4 4 8.6 4 5.4 0 8.6-2.4 9.2-5.4-1.6.2-3 .8-3.8 1.8" />
    </>
  ),
  static: (
    <>
      <rect x="4" y="5" width="16" height="12" rx="1.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M4 15.4h16M9 19h6" />
    </>
  ),
  auth: (
    <>
      <rect x="6" y="10.4" width="12" height="8.4" rx="1.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M8.4 10.4V8.2a3.6 3.6 0 0 1 7.2 0v2.2" />
    </>
  ),
  websockets: (
    <>
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M5 12a7 7 0 0 1 7-7" />
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M19 12a7 7 0 0 1-7 7" />
      <circle cx="12" cy="12" r="1.8" fill="currentColor" />
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M8.2 12a3.8 3.8 0 0 1 3.8-3.8M15.8 12A3.8 3.8 0 0 1 12 15.8" />
    </>
  ),
  redis: (
    <>
      <path fill="currentColor" d="M12 3.6 20 7.2 12 10.8 4 7.2 12 3.6Z" />
      <path fill="currentColor" d="M4 10.2 12 13.8l8-3.6v2.4L12 16.2 4 12.6v-2.4Z" opacity="0.75" />
      <path fill="currentColor" d="M4 14.4 12 18l8-3.6V17L12 20.6 4 17v-2.6Z" opacity="0.5" />
    </>
  ),
  cpp: (
    <>
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M10.4 7.2A5 5 0 1 0 10.4 16.8" />
      <path fill="currentColor" d="M13.2 11.2h1.5v1.5h1.5v1.5h-1.5v1.5h-1.5v-1.5h-1.5v-1.5h1.5z" />
      <path fill="currentColor" d="M17.4 11.2h1.5v1.5H20.4v1.5h-1.5v1.5h-1.5v-1.5h-1.5v-1.5h1.5z" />
    </>
  ),
  threejs: (
    <>
      <path fill="none" stroke="currentColor" strokeWidth="1.5" d="M12 3.4 20 8v8l-8 4.6L4 16V8l8-4.6Z" />
      <path fill="none" stroke="currentColor" strokeWidth="1.5" d="M12 12.2 20 8M12 12.2 4 8M12 12.2V20.6" />
    </>
  ),
  php: (
    <>
      <ellipse cx="12" cy="12" rx="9.2" ry="6.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path fill="currentColor" d="M7.2 9.2h2.1c1.3 0 2.1.7 2.1 1.8s-.8 1.8-2.1 1.8H8.4V15H7.2V9.2Zm1.2 2.6h.8c.6 0 .9-.3.9-.8s-.3-.8-.9-.8h-.8v1.6Zm4.3-2.6H15c1.4 0 2.3.8 2.3 2.1 0 1.4-.9 2.2-2.3 2.2h-1.1V15h-1.2V9.2Zm1.2 2.9h1c.7 0 1.1-.3 1.1-.8s-.4-.8-1.1-.8h-1v1.6Z" />
    </>
  ),
  vercel: (
    <path fill="currentColor" d="M12 4.2 21 19.8H3L12 4.2Z" />
  ),
  django: (
    <>
      <path fill="currentColor" d="M13.6 3.6h2.5v12.2c-1.3.4-2.5.6-3.8.6-3.4 0-5.5-1.8-5.5-4.8 0-3.1 2.2-5 5.4-5 .5 0 1 .1 1.4.2V3.6Zm0 5.5c-.3-.1-.7-.2-1.1-.2-1.6 0-2.6.9-2.6 2.5s1 2.5 2.6 2.5c.4 0 .8-.1 1.1-.2V9.1Z" />
      <path fill="currentColor" d="M13.6 18.2c1.5 0 2.8-.2 4.1-.6v2.2c-1.3.4-2.7.6-4.3.6-1.5 0-2.8-.2-4-.6v-2.2c1.2.4 2.6.6 4.2.6Z" />
    </>
  ),
}

const fallback = (
  <rect x="5" y="5" width="14" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
)

export default function SkillIcon({ name, className = 'skill-icon' }) {
  const key = skillKey(name)
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {glyphs[key] || fallback}
    </svg>
  )
}
