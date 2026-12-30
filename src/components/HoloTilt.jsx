import { useEffect } from 'react'

const SELECTOR = '.holo-panel:not(.header):not(.footer):not(.contact-form-panel):not(.universe-readout), .holo-object'

function clear(panel) {
  if (!panel) return
  panel.classList.remove('tilting')
  panel.style.removeProperty('--rx')
  panel.style.removeProperty('--ry')
  panel.style.removeProperty('--gx')
  panel.style.removeProperty('--gy')
  panel.style.removeProperty('--sx')
  panel.style.removeProperty('--sy')
}

export default function HoloTilt() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarse = window.matchMedia('(hover: none), (pointer: coarse)')
    const state = {
      panel: null,
      rx: 0,
      ry: 0,
      gx: 50,
      gy: 18,
      trx: 0,
      try: 0,
      tgx: 50,
      tgy: 18,
      raf: 0,
    }

    function apply() {
      if (!state.panel) return
      state.panel.style.setProperty('--rx', `${state.rx.toFixed(2)}deg`)
      state.panel.style.setProperty('--ry', `${state.ry.toFixed(2)}deg`)
      state.panel.style.setProperty('--gx', `${state.gx.toFixed(1)}%`)
      state.panel.style.setProperty('--gy', `${state.gy.toFixed(1)}%`)
      state.panel.style.setProperty('--sx', `${((state.ry / 8) * 10).toFixed(1)}px`)
      state.panel.style.setProperty('--sy', `${((state.rx / -6) * 12).toFixed(1)}px`)
    }

    function settled() {
      return (
        Math.abs(state.rx - state.trx) < 0.02 &&
        Math.abs(state.ry - state.try) < 0.02 &&
        Math.abs(state.gx - state.tgx) < 0.2 &&
        Math.abs(state.gy - state.tgy) < 0.2
      )
    }

    function tick() {
      state.rx += (state.trx - state.rx) * 0.16
      state.ry += (state.try - state.ry) * 0.16
      state.gx += (state.tgx - state.gx) * 0.18
      state.gy += (state.tgy - state.gy) * 0.18
      apply()
      if (!settled()) {
        state.raf = requestAnimationFrame(tick)
        return
      }
      state.rx = state.trx
      state.ry = state.try
      state.gx = state.tgx
      state.gy = state.tgy
      apply()
      if (!state.panel || (state.trx === 0 && state.try === 0 && !state.panel.matches(':hover'))) {
        clear(state.panel)
        state.panel = null
      }
      state.raf = 0
    }

    function start() {
      if (!state.raf) state.raf = requestAnimationFrame(tick)
    }

    function rest(panel) {
      if (state.panel && state.panel !== panel) clear(state.panel)
      state.panel = panel
      state.trx = 0
      state.try = 0
      state.tgx = 50
      state.tgy = 18
      start()
    }

    function onMove(event) {
      if (reduced.matches || coarse.matches) {
        clear(state.panel)
        state.panel = null
        return
      }
      const panel = event.target.closest?.(SELECTOR) || null
      if (!panel) {
        if (state.panel) rest(state.panel)
        return
      }
      if (state.panel && state.panel !== panel) {
        clear(state.panel)
        state.rx = 0
        state.ry = 0
        state.gx = 50
        state.gy = 18
      }
      state.panel = panel
      const box = panel.getBoundingClientRect()
      const px = (event.clientX - box.left) / Math.max(box.width, 1)
      const py = (event.clientY - box.top) / Math.max(box.height, 1)
      state.trx = (0.5 - py) * 5.2
      state.try = (px - 0.5) * 7.2
      state.tgx = px * 100
      state.tgy = py * 100
      panel.classList.add('tilting')
      start()
    }

    function onLeave() {
      if (state.panel) rest(state.panel)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      if (state.raf) cancelAnimationFrame(state.raf)
      clear(state.panel)
    }
  }, [])

  return null
}
