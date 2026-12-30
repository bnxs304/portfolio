import { useEffect, useRef, useState } from 'react'
import SkillIcon from './SkillIcon.jsx'
import {
  collapseTower,
  createBlocks,
  createMotion,
  impulseTower,
  layoutYard,
  platformBox,
  poseOnTower,
  settleFallen,
  settleSquash,
  shiftStacked,
  stepFlying,
  stepHeld,
  stepTowerMotion,
  throwVelocity,
  towerHasFallen,
  towerScore,
  fluentPieceIds,
} from '../data/tower.js'

function bestKey(mode) {
  return `stack-tower-best-${mode}`
}

function readBest(mode) {
  try {
    return (
      Number(window.localStorage.getItem(bestKey(mode))) ||
      Number(window.localStorage.getItem(`architect-tower-best-${mode}`)) ||
      0
    )
  } catch {
    return 0
  }
}

function clampStretch(vy) {
  const amount = Math.min(0.1, Math.abs(vy) / 4800)
  return 1 + amount
}

function sameSize(left, right) {
  return Math.abs(left.w - right.w) < 1 && Math.abs(left.h - right.h) < 1
}

export default function StackGame({ embedded = false }) {
  const arenaRef = useRef(null)
  const reticleRef = useRef(null)
  const keysActive = useRef(!embedded)
  const pieceNodes = useRef({})
  const aimRef = useRef({ x: 0, y: 0, key: null, active: false })
  const blocksRef = useRef(createBlocks())
  const heldRef = useRef(null)
  const samplesRef = useRef([])
  const overRef = useRef(false)
  const frameRef = useRef(0)
  const lastTime = useRef(0)
  const clockRef = useRef(0)
  const modeRef = useRef('steady')
  const setRef = useRef('all')
  const reducedRef = useRef(false)
  const motionRef = useRef(createMotion())
  const arenaSizeRef = useRef({ w: 720, h: 680 })
  const platformRef = useRef(platformBox({ w: 720, h: 680 }))
  const [blocks, setBlocks] = useState(() => createBlocks())
  const [combo, setCombo] = useState(0)
  const [best, setBest] = useState(0)
  const [over, setOver] = useState(false)
  const [showOver, setShowOver] = useState(false)
  const [fallenHeight, setFallenHeight] = useState(0)
  const [heldKey, setHeldKey] = useState(null)
  const [reduced, setReduced] = useState(false)
  const [mode, setMode] = useState('steady')
  const [pieceSet, setPieceSet] = useState('all')
  const [platform, setPlatform] = useState(() => platformBox({ w: 720, h: 680 }))

  const stacked = blocks.filter((block) => block.state === 'stacked')
  const score = towerScore(stacked.length, combo, mode)

  function commit(next) {
    blocksRef.current = next
    setBlocks(next)
  }

  function commitMotion(next) {
    motionRef.current = next
  }

  function measure() {
    const box = arenaRef.current?.getBoundingClientRect()
    if (!box) return { w: 720, h: 680 }
    return { w: box.width, h: box.height }
  }

  function paint() {
    const plate = platformRef.current
    const angle = reducedRef.current ? 0 : motionRef.current.angle
    blocksRef.current.forEach((block) => {
      const node = pieceNodes.current[block.key]
      if (!node) return
      const squash = reducedRef.current ? 0 : block.squash || 0
      const pose = block.state === 'stacked' ? poseOnTower(block, plate, angle) : null
      const stretch = block.state === 'flying' ? clampStretch(block.vy) : 1
      const rotate = pose ? pose.rotate : block.rot || 0
      const held = heldRef.current?.key === block.key
      node.style.left = `${pose ? pose.left : block.x}px`
      node.style.top = `${pose ? pose.top : block.y}px`
      node.style.transform = `rotate(${rotate}deg) scale(${held ? 1.05 : 1}, ${
        held ? 1.05 : stretch * (1 - squash * 0.28)
      })`
      node.classList.toggle('land', squash > 0.02)
      node.classList.toggle('held', held)
      node.classList.toggle(
        'aimed',
        Boolean(aimRef.current.key) && block.key === aimRef.current.key && block.state === 'yard',
      )
    })
    arenaRef.current?.classList.toggle('tipping', motionRef.current.tipping)
    arenaRef.current?.classList.toggle(
      'selecting',
      Boolean(aimRef.current.active) && !heldRef.current && !overRef.current,
    )
    if (reticleRef.current && aimRef.current.active) {
      reticleRef.current.style.left = `${aimRef.current.x}px`
      reticleRef.current.style.top = `${aimRef.current.y}px`
    }
    const pad = arenaRef.current?.querySelector('.tower-platform')
    if (pad) {
      pad.style.left = `${plate.x}px`
      pad.style.top = `${plate.y}px`
      pad.style.width = `${plate.w}px`
    }
  }

  function piecesFor(nextSet) {
    return nextSet === 'fluent' ? fluentPieceIds : null
  }

  function resetGame(nextMode = modeRef.current, nextSet = setRef.current) {
    const size = measure()
    const next = layoutYard(createBlocks(size, piecesFor(nextSet)), size)
    const plate = platformBox(size, 0, nextMode, reducedRef.current)
    heldRef.current = null
    samplesRef.current = []
    overRef.current = false
    clearAim()
    clockRef.current = 0
    modeRef.current = nextMode
    setRef.current = nextSet
    arenaSizeRef.current = size
    platformRef.current = plate
    setHeldKey(null)
    setCombo(0)
    setOver(false)
    setShowOver(false)
    setFallenHeight(0)
    setMode(nextMode)
    setPieceSet(nextSet)
    setPlatform(plate)
    setBest(readBest(nextMode))
    commitMotion(createMotion())
    commit(next)
    requestAnimationFrame(paint)
  }

  function syncArena() {
    const size = measure()
    const prev = arenaSizeRef.current
    if (sameSize(size, prev)) return
    if (Math.abs(size.w - prev.w) >= 1 || blocksRef.current.every((block) => block.state === 'yard')) {
      resetGame()
      return
    }
    const plate = platformBox(size, clockRef.current, modeRef.current, reducedRef.current)
    const dy = plate.y - platformRef.current.y
    arenaSizeRef.current = size
    platformRef.current = plate
    setPlatform(plate)
    commit(
      layoutYard(
        blocksRef.current.map((block) =>
          block.state === 'stacked' || block.state === 'flying' || block.state === 'fallen'
            ? { ...block, y: block.y + dy }
            : block,
        ),
        size,
      ),
    )
  }

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      reducedRef.current = media.matches
      setReduced(media.matches)
    }
    update()
    media.addEventListener('change', update)
    resetGame('steady')
    window.addEventListener('resize', syncArena)
    const observer = new ResizeObserver(syncArena)
    if (arenaRef.current) observer.observe(arenaRef.current)
    return () => {
      media.removeEventListener('change', update)
      window.removeEventListener('resize', syncArena)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (score > best) {
      setBest(score)
      try {
        window.localStorage.setItem(bestKey(mode), String(score))
      } catch {
        /* ignore storage failures */
      }
    }
  }, [score, best, mode])

  useEffect(() => {
    paint()
  }, [blocks, heldKey, reduced])

  useEffect(() => {
    function tick(time) {
      const dt = Math.min(0.05, (time - (lastTime.current || time)) / 1000)
      lastTime.current = time
      clockRef.current += dt

      const size = arenaSizeRef.current
      const plate = platformBox(size, clockRef.current, modeRef.current, reducedRef.current)
      const dx = plate.x - platformRef.current.x
      platformRef.current = plate
      let current = blocksRef.current
      let stateChanged = false

      if (dx && current.some((block) => block.state === 'stacked')) {
        current = shiftStacked(current, dx)
      }
      if (heldRef.current) {
        const held = heldRef.current
        current = current.map((block) =>
          block.key === held.key ? stepHeld(block, held.tx, held.ty, dt, reducedRef.current) : block,
        )
      }
      if (!reducedRef.current && current.some((block) => block.squash)) {
        current = settleSquash(current, dt)
      }
      if (current.some((block) => block.state === 'fallen')) {
        current = settleFallen(current, dt)
      }

      const flying = current.some((block) => block.state === 'flying')
      if (flying) {
        const before = current.filter((block) => block.state === 'stacked').length
        let missed = false
        let landedBlock = null
        let glancedBlock = null
        const steps = Math.max(3, Math.ceil(dt / 0.008))
        let next = current
        for (let step = 0; step < steps; step += 1) {
          next = next.map((block) => {
            if (block.state !== 'flying') return block
            const result = stepFlying(block, dt / steps, size, next, plate)
            if (result.miss) missed = true
            if (result.glance) glancedBlock = { ...result.block, vx: block.vx, vy: block.vy }
            if (result.block.state === 'stacked' && block.state === 'flying') {
              landedBlock = { ...result.block, vx: block.vx, vy: block.vy }
            }
            return result.block
          })
        }
        if (glancedBlock) {
          commitMotion(impulseTower(motionRef.current, glancedBlock, plate, next))
        }

        if (overRef.current) {
          current = next
          stateChanged = next.some((block, index) => block.state !== blocksRef.current[index].state)
        } else if (missed && before === 0) {
          current = layoutYard(
            next.map((block) =>
              block.state === 'fallen' ? { ...block, state: 'yard', vx: 0, vy: 0, vr: 0, rot: 0 } : block,
            ),
            size,
          )
          stateChanged = true
        } else if (missed) {
          const height = next.filter((block) => block.state === 'stacked').length
          current = next
          stateChanged = true
          overRef.current = true
          setOver(true)
          setFallenHeight(height)
          setCombo(0)
          window.setTimeout(() => setShowOver(true), reducedRef.current ? 0 : 720)
        } else {
          const landed = next.filter((block) => block.state === 'stacked').length > before
          current = next
          if (landed && landedBlock) {
            commitMotion(impulseTower(motionRef.current, landedBlock, plate, next))
            setCombo((value) => value + 1)
            stateChanged = true
          } else {
            stateChanged = next.some((block, index) => block.state !== blocksRef.current[index].state)
          }
        }
      }

      blocksRef.current = current

      if (!overRef.current && current.some((block) => block.state === 'stacked')) {
        const nextMotion = stepTowerMotion(
          motionRef.current,
          current,
          plate,
          dt,
          reducedRef.current,
        )
        commitMotion(nextMotion)
        if (towerHasFallen(nextMotion) || (reducedRef.current && nextMotion.tipping)) {
          const height = current.filter((block) => block.state === 'stacked').length
          current = collapseTower(current, plate, nextMotion)
          blocksRef.current = current
          stateChanged = true
          overRef.current = true
          setOver(true)
          setFallenHeight(height)
          setCombo(0)
          window.setTimeout(() => setShowOver(true), reducedRef.current ? 0 : 720)
        }
      }

      if (stateChanged) setBlocks(current)
      paint()
      frameRef.current = requestAnimationFrame(tick)
    }
    frameRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameRef.current)
  }, [])

  function localPoint(event) {
    const box = arenaRef.current.getBoundingClientRect()
    return { x: event.clientX - box.left, y: event.clientY - box.top }
  }

  function clearAim() {
    aimRef.current = { x: 0, y: 0, key: null, active: false }
    arenaRef.current?.classList.remove('selecting')
    if (reticleRef.current) {
      reticleRef.current.style.left = ''
      reticleRef.current.style.top = ''
    }
    Object.values(pieceNodes.current).forEach((node) => node?.classList.remove('aimed'))
  }

  function aim(event) {
    const arena = arenaRef.current
    if (!arena || heldRef.current || overRef.current) {
      clearAim()
      return
    }
    const point = localPoint(event)
    let chosen = null
    let bestDist = 86
    blocksRef.current.forEach((block) => {
      if (block.state !== 'yard') return
      const inside =
        point.x >= block.x &&
        point.x <= block.x + block.w &&
        point.y >= block.y &&
        point.y <= block.y + block.h
      if (inside) {
        chosen = block
        bestDist = 0
        return
      }
      const dist = Math.hypot(point.x - (block.x + block.w / 2), point.y - (block.y + block.h / 2))
      if (dist < bestDist) {
        chosen = block
        bestDist = dist
      }
    })
    aimRef.current = { x: point.x, y: point.y, key: chosen?.key || null, active: true }
    arena.classList.add('selecting')
    arena.style.setProperty('--aim-x', `${point.x}px`)
    arena.style.setProperty('--aim-y', `${point.y}px`)
    if (reticleRef.current) {
      reticleRef.current.style.left = `${point.x}px`
      reticleRef.current.style.top = `${point.y}px`
    }
    blocksRef.current.forEach((block) => {
      pieceNodes.current[block.key]?.classList.toggle('aimed', block.key === chosen?.key)
    })
  }

  function onArenaMove(event) {
    drag(event)
    if (heldRef.current) clearAim()
    else aim(event)
  }

  function selectAimed(event) {
    if (overRef.current || heldRef.current) return
    if (event.target.closest('.tower-piece, .tower-over, .btn')) return
    const key = aimRef.current.key
    if (!key) return
    grab(event, key)
  }

  function grab(event, key) {
    if (overRef.current) return
    const block = blocksRef.current.find((item) => item.key === key)
    if (!block || block.state === 'stacked' || block.state === 'flying') return
    event.preventDefault()
    keysActive.current = true
    clearAim()
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      /* synthetic pointer events may not support capture */
    }
    const point = localPoint(event)
    heldRef.current = {
      key,
      dx: point.x - block.x,
      dy: point.y - block.y,
      tx: block.x,
      ty: block.y,
    }
    samplesRef.current = [{ ...point, t: performance.now() }]
    setHeldKey(key)
    commit(
      blocksRef.current.map((item) =>
        item.key === key ? { ...item, state: 'held', vx: 0, vy: 0, vr: 0, rot: 0 } : item,
      ),
    )
  }

  function drag(event) {
    if (!heldRef.current) return
    const point = localPoint(event)
    samplesRef.current = [...samplesRef.current.slice(-6), { ...point, t: performance.now() }]
    const held = heldRef.current
    held.tx = point.x - held.dx
    held.ty = point.y - held.dy
  }

  function release() {
    if (!heldRef.current) return
    const key = heldRef.current.key
    const held = blocksRef.current.find((item) => item.key === key)
    const flick = reduced ? { vx: 0, vy: 90 } : throwVelocity(samplesRef.current, held?.mass || 1)
    heldRef.current = null
    samplesRef.current = []
    setHeldKey(null)
    commit(
      blocksRef.current.map((item) =>
        item.key === key
          ? {
              ...item,
              state: 'flying',
              vx: flick.vx + (item.vx || 0) * 0.45,
              vy: flick.vy + (item.vy || 0) * 0.35,
              vr: 0,
              rot: 0,
            }
          : item,
      ),
    )
  }

  useEffect(() => {
    function onKey(event) {
      if (embedded && !keysActive.current) return
      if (overRef.current) return
      const current =
        blocksRef.current.find((block) => block.state === 'held') ||
        blocksRef.current.find((block) => block.state === 'yard')
      if (!current) return
      const step = 16
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' ', 'Enter'].includes(event.key)) {
        event.preventDefault()
      }
      if (event.key === 'Enter' && current.state === 'yard') {
        commit(
          blocksRef.current.map((item) =>
            item.key === current.key ? { ...item, state: 'held' } : item,
          ),
        )
        setHeldKey(current.key)
        heldRef.current = { key: current.key, dx: 0, dy: 0, tx: current.x, ty: current.y }
        return
      }
      if ((event.key === ' ' || event.key === 'Enter') && current.state === 'held') {
        samplesRef.current = []
        release()
        return
      }
      const dx = event.key === 'ArrowLeft' ? -step : event.key === 'ArrowRight' ? step : 0
      const dy = event.key === 'ArrowUp' ? -step : event.key === 'ArrowDown' ? step : 0
      if (!dx && !dy) return
      const nextX = current.x + dx
      const nextY = current.y + dy
      heldRef.current = { key: current.key, dx: 0, dy: 0, tx: nextX, ty: nextY }
      commit(
        blocksRef.current.map((item) =>
          item.key === current.key ? { ...item, state: 'held', x: nextX, y: nextY } : item,
        ),
      )
      setHeldKey(current.key)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [embedded, reduced])

  return (
    <div className={embedded ? 'stack-game embedded' : 'stack-game'}>
      <div className="tower-toolbar holo-panel">
        <div className="game-hud" aria-live="polite">
          <p>
            Height <strong>{stacked.length}</strong>
          </p>
          <p>
            Score <strong>{score}</strong>
          </p>
          <p>
            Best <strong>{best}</strong>
          </p>
          <p>
            Left <strong>{blocks.filter((block) => block.state === 'yard' || block.state === 'held').length}</strong>
          </p>
          {combo > 1 ? (
            <p>
              Combo <strong>{combo}</strong>
            </p>
          ) : null}
        </div>
        <div className="tower-modes">
          <button
            type="button"
            className={pieceSet === 'all' ? 'chip active' : 'chip'}
            onClick={() => resetGame(mode, 'all')}
          >
            All
          </button>
          <button
            type="button"
            className={pieceSet === 'fluent' ? 'chip active' : 'chip'}
            onClick={() => resetGame(mode, 'fluent')}
          >
            Most familiar
          </button>
          <button
            type="button"
            className={mode === 'steady' ? 'chip active' : 'chip'}
            onClick={() => resetGame('steady')}
          >
            Steady pad
          </button>
          <button
            type="button"
            className={mode === 'moving' ? 'chip active' : 'chip'}
            onClick={() => resetGame('moving')}
          >
            Moving pad
          </button>
          <button type="button" className="chip tower-reset" onClick={() => resetGame(mode)}>
            New tower
          </button>
        </div>
      </div>

      <div className="tower-stage wide">
        <div
          ref={arenaRef}
          className={[
            'tower-arena',
            over ? 'over' : '',
            mode === 'moving' ? 'moving' : '',
            heldKey ? 'holding' : '',
          ].join(' ')}
          tabIndex={0}
          onFocus={() => {
            keysActive.current = true
          }}
          onBlur={() => {
            if (embedded) keysActive.current = false
          }}
          onPointerMove={onArenaMove}
          onPointerDown={selectAimed}
          onPointerUp={release}
          onPointerCancel={release}
          onPointerLeave={clearAim}
        >
          <div className="tower-floor" aria-hidden="true" />
          <div className="tower-reticle" ref={reticleRef} aria-hidden="true" />
          <div
            className="tower-platform"
            style={{
              left: platform.x,
              top: platform.y,
              width: platform.w,
            }}
          />

          {blocks.map((block) => (
            <button
              key={block.key}
              ref={(node) => {
                pieceNodes.current[block.key] = node
              }}
              type="button"
              className={[
                'tower-piece',
                block.state,
                heldKey === block.key ? 'held' : '',
                reduced ? '' : block.state === 'yard' ? 'float' : '',
              ].join(' ')}
              style={{
                left: block.x,
                top: block.y,
                width: block.w,
                height: block.h,
                '--hue': block.hue,
                '--mass': block.mass,
                fontSize: block.w < 84 ? '0.7rem' : block.w < 110 ? '0.78rem' : '0.86rem',
                animationDelay: `${(block.w % 7) * 0.12}s`,
              }}
              onPointerDown={(event) => grab(event, block.key)}
              onPointerMove={drag}
              onPointerUp={release}
              onPointerCancel={release}
              disabled={block.state === 'stacked' || over}
            >
              <SkillIcon name={block.id} />
              <span>{block.label}</span>
            </button>
          ))}

          {!stacked.length && !over ? (
            <p className="tower-hint">
              {mode === 'moving' ? 'The pad is moving. Time the throw.' : 'Throw the first block on the pad.'}
            </p>
          ) : null}
          {showOver ? (
            <div className="tower-over">
              <p>Tower fell. Height {fallenHeight}.</p>
              <button type="button" className="btn primary" onClick={() => resetGame(mode)}>
                New tower
              </button>
            </div>
          ) : null}
        </div>
        <p className="tower-help">
          {mode === 'moving'
            ? 'Moving pad. Land softly and keep the tower balanced.'
            : 'Drag a block onto the pad. Flick to throw. Keep the tower balanced.'}
        </p>
      </div>
    </div>
  )
}
