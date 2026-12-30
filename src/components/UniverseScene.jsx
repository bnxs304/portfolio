import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { profile, universeBodies } from '../data/site.js'

const UniverseCanvas = lazy(() => import('./UniverseCanvas.jsx'))

function canUseWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
  } catch {
    return false
  }
}

function OrbitFallback({ selected, onSelect }) {
  const maxOrbit = Math.max(...universeBodies.map((body) => body.orbit), 1)

  return (
    <div className="universe-fallback" aria-hidden="false">
      <span className="fallback-ring work" aria-hidden="true" />
      <span className="fallback-ring site" aria-hidden="true" />
      <button type="button" className="fallback-core" onClick={() => onSelect('core')}>
        {profile.name}
      </button>
      {universeBodies.map((body) => {
        const angle = body.phase - Math.PI / 2
        const radius = 16 + (body.orbit / maxOrbit) * 28
        const left = Math.min(84, Math.max(16, 50 + Math.cos(angle) * radius))
        const top = Math.min(84, Math.max(16, 50 + Math.sin(angle) * radius))
        return (
          <button
            key={body.id}
            type="button"
            className={selected === body.id ? 'fallback-planet active' : 'fallback-planet'}
            style={{
              left: `${left}%`,
              top: `${top}%`,
              '--planet': body.color,
            }}
            onClick={() => onSelect(body.id)}
          >
            {body.short || body.label}
          </button>
        )
      })}
    </div>
  )
}

function PlanetReadout({ active, selected }) {
  return (
    <>
      <div className="holo-bar">
        <span className="holo-bar-label">{selected === 'core' ? 'Centre' : active.kind === 'site' ? 'Site' : 'Work'}</span>
        <span className="holo-bar-status">Readout</span>
      </div>
      <h2>{active.label}</h2>
      <p>{active.summary}</p>
      <Link className="btn primary" to={active.href}>
        {active.action || `Open ${active.label}`}
      </Link>
    </>
  )
}

export default function UniverseScene({ mode = 'explore' }) {
  const [selected, setSelected] = useState(null)
  const [reduced, setReduced] = useState(false)
  const [webgl, setWebgl] = useState(true)
  const hero = mode === 'hero'

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    update()
    media.addEventListener('change', update)
    setWebgl(canUseWebGL())
    return () => media.removeEventListener('change', update)
  }, [])

  const active = useMemo(() => {
    if (selected === 'core') {
      return {
        label: profile.name,
        summary: profile.intro,
        href: '/recruiter',
        action: 'Open recruiter profile',
        kind: 'core',
      }
    }
    return universeBodies.find((body) => body.id === selected) || null
  }, [selected])

  const useCanvas = webgl && !reduced

  return (
    <div className={hero ? 'universe-scene hero-scene' : 'universe-scene'}>
      <div className="universe-stage">
        <div className="universe-hud" aria-hidden="true">
          <span>SYS · MAP</span>
          <span>{active ? active.label : 'Inner work · Outer site'}</span>
        </div>
        <span className="universe-scan" aria-hidden="true" />
        {useCanvas ? (
          <Suspense fallback={<OrbitFallback selected={selected} onSelect={setSelected} />}>
            <UniverseCanvas
              selected={selected}
              onSelect={setSelected}
              autoRotate={!reduced}
              transparent
            />
          </Suspense>
        ) : (
          <OrbitFallback selected={selected} onSelect={setSelected} />
        )}
        {hero && active ? (
          <aside className="universe-readout holo-panel">
            <PlanetReadout active={active} selected={selected} />
          </aside>
        ) : null}
        <p className="universe-hint">
          {useCanvas ? 'Select a named planet. Drag to look.' : 'Select a planet.'}
        </p>
      </div>

      <nav className="universe-nav" aria-label="Universe planets">
        <button
          type="button"
          className={!selected || selected === 'core' ? 'chip active' : 'chip'}
          onClick={() => setSelected('core')}
        >
          {profile.name}
        </button>
        {universeBodies.map((body) => (
          <button
            key={body.id}
            type="button"
            className={selected === body.id ? 'chip active' : 'chip'}
            onClick={() => setSelected(body.id)}
          >
            {body.label}
          </button>
        ))}
      </nav>

      {hero ? null : active ? (
        <aside className="universe-panel holo-panel">
          <PlanetReadout active={active} selected={selected} />
        </aside>
      ) : (
        <aside className="universe-panel holo-panel">
          <div className="holo-bar">
            <span className="holo-bar-label">Explore</span>
            <span className="holo-bar-status">Standby</span>
          </div>
          <h2>Choose a planet</h2>
          <p>Inner orbits are live work. Outer orbits are site paths.</p>
        </aside>
      )}
    </div>
  )
}
