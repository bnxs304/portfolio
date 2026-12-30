const paths = {
  github: (
    <path
      fill="currentColor"
      d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.5 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .28.18.61.69.5A10.05 10.05 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"
    />
  ),
  linkedin: (
    <path
      fill="currentColor"
      d="M6.54 8.75H3.56V20h2.98V8.75ZM5.05 4A1.73 1.73 0 1 0 5.06 7.46 1.73 1.73 0 0 0 5.05 4ZM20.44 20h-2.97v-5.6c0-1.34-.02-3.05-1.86-3.05-1.86 0-2.15 1.45-2.15 2.95V20H10.5V8.75h2.85v1.54h.04c.4-.75 1.37-1.54 2.82-1.54 3.01 0 3.57 1.98 3.57 4.56V20Z"
    />
  ),
  email: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      d="M4 6.75h16v10.5H4zM4.4 7.2 12 12.4l7.6-5.2"
    />
  ),
  cv: (
    <>
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
        d="M7 3.75h7.2L19 8.6V20.25H7z"
      />
      <path fill="none" stroke="currentColor" strokeWidth="1.7" d="M14.1 3.9v4.8H19" />
      <path fill="none" stroke="currentColor" strokeWidth="1.7" d="M9.4 12.2h5.2M9.4 15.4h5.2" />
    </>
  ),
  external: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M10 6.5H6.5v11h11V14M13.5 6.5H17.5V10.5M17.2 6.8 11 13"
    />
  ),
}

export default function Icon({ name, className = 'icon' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {paths[name]}
    </svg>
  )
}
