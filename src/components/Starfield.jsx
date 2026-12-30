import { useEffect, useRef } from 'react'

function makeStars(width, height) {
  const count = Math.round((width * height) / 4200)
  return Array.from({ length: Math.max(90, count) }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.35 + 0.25,
    a: Math.random() * 0.55 + 0.25,
    twinkle: Math.random() * Math.PI * 2,
    speed: 0.4 + Math.random() * 0.8,
  }))
}

export default function Starfield() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const context = canvas.getContext('2d')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let stars = []
    let frame = 0
    let width = 0
    let height = 0

    function resize() {
      width = window.innerWidth
      height = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      stars = makeStars(width, height)
    }

    function paint(time) {
      context.clearRect(0, 0, width, height)
      for (const star of stars) {
        const pulse = reduced.matches ? 1 : 0.72 + Math.sin(time * 0.001 * star.speed + star.twinkle) * 0.28
        context.beginPath()
        context.fillStyle = `rgba(214, 236, 255, ${star.a * pulse})`
        context.arc(star.x, star.y, star.r, 0, Math.PI * 2)
        context.fill()
      }
      if (!reduced.matches) frame = requestAnimationFrame(paint)
    }

    function start() {
      cancelAnimationFrame(frame)
      resize()
      if (reduced.matches) paint(0)
      else frame = requestAnimationFrame(paint)
    }

    start()
    window.addEventListener('resize', start)
    reduced.addEventListener('change', start)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', start)
      reduced.removeEventListener('change', start)
    }
  }, [])

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />
}
