export const MIN_OVERLAP = 0.22
export const GRAVITY = 1680
export const AIR_DRAG = 0.991
export const FLOOR_PAD = 18
export const LAND_SQUASH_MS = 280
export const TIP_ANGLE = 15
export const FALL_ANGLE = 32

export const towerPieces = [
  { id: 'react', label: 'React', w: 118, h: 34, hue: 188 },
  { id: 'postgresql', label: 'PostgreSQL', w: 132, h: 32, hue: 214 },
  { id: 'material-ui', label: 'Material UI', w: 108, h: 36, hue: 204 },
  { id: 'docker', label: 'Docker', w: 96, h: 30, hue: 198 },
  { id: 'python', label: 'Python', w: 86, h: 34, hue: 48 },
  { id: 'nodejs', label: 'Node.js', w: 92, h: 34, hue: 128 },
  { id: 'firebase', label: 'Firebase', w: 98, h: 32, hue: 32 },
  { id: 'flask', label: 'Flask', w: 76, h: 34, hue: 168 },
  { id: 'sqlite', label: 'SQLite', w: 82, h: 32, hue: 196 },
  { id: 'stripe', label: 'Stripe', w: 80, h: 34, hue: 252 },
  { id: 'vite', label: 'Vite', w: 70, h: 32, hue: 268 },
  { id: 'html-css', label: 'HTML', w: 74, h: 34, hue: 16 },
  { id: 'express', label: 'Express', w: 90, h: 30, hue: 0 },
  { id: 'javascript', label: 'JavaScript', w: 112, h: 34, hue: 50 },
  { id: 'css', label: 'CSS', w: 68, h: 30, hue: 220 },
  { id: 'electron', label: 'Electron', w: 100, h: 34, hue: 186 },
  { id: 'pytest', label: 'pytest', w: 78, h: 30, hue: 142 },
  { id: 'fastapi', label: 'FastAPI', w: 94, h: 32, hue: 164 },
  { id: 'redis', label: 'Redis', w: 76, h: 32, hue: 4 },
  { id: 'sklearn', label: 'scikit-learn', w: 120, h: 34, hue: 28 },
  { id: 'cpp', label: 'C/C++', w: 84, h: 36, hue: 210 },
  { id: 'django', label: 'Django', w: 88, h: 32, hue: 140 },
  { id: 'php', label: 'PHP', w: 66, h: 32, hue: 268 },
  { id: 'vercel', label: 'Vercel', w: 94, h: 36, hue: 0 },
]

export const fluentPieceIds = [
  'javascript',
  'python',
  'html-css',
  'css',
  'react',
  'vite',
  'material-ui',
  'nodejs',
  'express',
  'firebase',
  'flask',
  'sqlite',
  'php',
]

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

export function overlap(left, right) {
  const start = Math.max(left.x, right.x)
  const end = Math.min(left.x + left.w, right.x + right.w)
  return Math.max(0, end - start)
}

export function pieceScale(arena) {
  if (!arena?.w) return 1
  if (arena.w < 420) return 0.72
  if (arena.w < 560) return 0.86
  if (arena.w < 900) return 1
  return 1.16
}

export function pieceMass(w, h) {
  return Math.max(0.7, (w * h) / 2200)
}

export function createMotion() {
  return { angle: 0, omega: 0, tipping: false }
}

export function createBlocks(arena = { w: 720 }, pieceIds = null) {
  const scale = pieceScale(arena)
  const pieces = pieceIds
    ? towerPieces.filter((piece) => pieceIds.includes(piece.id))
    : towerPieces
  return pieces.map((piece) => {
    const w = Math.round(piece.w * scale)
    const h = Math.round(piece.h * scale)
    return {
      ...piece,
      w,
      h,
      mass: pieceMass(w, h),
      key: piece.id,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      vr: 0,
      rot: 0,
      state: 'yard',
      supportX: 0,
      supportW: w,
      squash: 0,
    }
  })
}

export function layoutYard(blocks, arena) {
  const yard = blocks.filter((block) => block.state === 'yard')
  const compact = arena.w < 520
  const wide = arena.w >= 900
  const cols = compact ? 3 : arena.w < 760 ? 4 : 5
  const gapY = compact ? 8 : wide ? 14 : 12
  const rowH = compact ? 40 : wide ? 58 : 52
  const rowWidth = Math.min(arena.w - 24, cols * (compact ? 112 : wide ? 168 : 142))
  const startX = (arena.w - rowWidth) / 2

  return blocks.map((block) => {
    if (block.state !== 'yard') return block
    const index = yard.findIndex((item) => item.key === block.key)
    const col = index % cols
    const row = Math.floor(index / cols)
    const cellW = rowWidth / cols
    return {
      ...block,
      x: startX + col * cellW + (cellW - block.w) / 2,
      y: (compact ? 10 : 16) + row * (rowH + gapY),
      vx: 0,
      vy: 0,
      vr: 0,
      rot: 0,
      squash: 0,
    }
  })
}

export function platformBox(arena, time = 0, mode = 'steady', reduced = false) {
  const moving = mode === 'moving'
  const w = Math.min(moving ? 220 : 260, arena.w * (moving ? 0.36 : 0.42))
  const mid = (arena.w - w) / 2
  const amplitude = Math.max(24, (arena.w - w) / 2 - 18)
  const speed = reduced ? 0.55 : 1.15
  return {
    x: moving ? mid + Math.sin(time * speed) * amplitude : mid,
    y: arena.h - FLOOR_PAD - 18,
    w,
    h: 18,
  }
}

export function shiftStacked(blocks, dx) {
  if (!dx) return blocks
  return blocks.map((block) =>
    block.state === 'stacked'
      ? { ...block, x: block.x + dx, supportX: block.supportX + dx }
      : block,
  )
}

export function throwVelocity(samples, mass = 1) {
  if (samples.length < 2) return { vx: 0, vy: 0 }
  const last = samples[samples.length - 1]
  const prev = samples[Math.max(0, samples.length - 5)]
  const dt = Math.max(16, last.t - prev.t) / 1000
  const heft = Math.sqrt(Math.max(0.7, mass))
  return {
    vx: clamp((((last.x - prev.x) / dt) * 1.02) / heft, -860, 860),
    vy: clamp((((last.y - prev.y) / dt) * 1.02) / heft, -1080, 1080),
  }
}

export function stepHeld(block, grabX, grabY, dt, reduced = false) {
  if (reduced) {
    return { ...block, x: grabX, y: grabY, vx: 0, vy: 0 }
  }
  const mass = block.mass || 1
  const stiffness = 46 / Math.sqrt(mass)
  const damp = 9.2
  const hang = 6 + mass * 5
  let vx = block.vx || 0
  let vy = block.vy || 0
  vx += ((grabX - block.x) * stiffness - vx * damp) * dt
  vy += (GRAVITY * 0.38 + (grabY + hang - block.y) * stiffness - vy * damp) * dt
  return {
    ...block,
    vx,
    vy,
    x: block.x + vx * dt,
    y: block.y + vy * dt,
  }
}

export function surfacesFor(block, blocks, platform) {
  const stacked = blocks
    .filter((item) => item.state === 'stacked' && item.key !== block.key)
    .map((item) => ({
      x: item.x,
      y: item.y,
      w: item.w,
      top: item.y,
    }))
  return [{ x: platform.x, y: platform.y, w: platform.w, top: platform.y }, ...stacked]
}

export function landOnSurface(block, surfaces, previousY = block.y) {
  const bottom = block.y + block.h
  const previousBottom = previousY + block.h
  let best = null

  surfaces.forEach((surface) => {
    const hit = overlap(block, surface)
    if (hit < Math.min(block.w, surface.w) * MIN_OVERLAP) return
    const crossed = previousBottom <= surface.top + 16 && bottom >= surface.top - 4
    const resting = Math.abs(bottom - surface.top) <= 12
    if (!crossed && !resting) return
    if (!best || surface.top < best.top) best = { ...surface, hit }
  })

  if (!best) return null

  const supportX = Math.max(block.x, best.x)
  const supportW = Math.min(block.x + block.w, best.x + best.w) - supportX
  const impact = clamp(Math.abs(block.vy) / 1200, 0.1, 0.38)
  return {
    ...block,
    y: best.top - block.h,
    vx: 0,
    vy: 0,
    vr: 0,
    rot: 0,
    state: 'stacked',
    supportX,
    supportW,
    squash: impact * (0.7 + block.mass * 0.18),
  }
}

function verticalOverlap(left, right) {
  return Math.min(left.y + left.h, right.y + right.h) - Math.max(left.y, right.y)
}

export function stepFlying(block, dt, arena, blocks, platform) {
  const previousY = block.y
  const mass = block.mass || 1
  const drag = AIR_DRAG ** (1 / Math.sqrt(mass))
  const next = {
    ...block,
    vy: block.vy + GRAVITY * dt,
    vx: block.vx * drag,
    x: block.x + block.vx * dt,
    y: block.y + block.vy * dt,
    vr: block.collapsing ? (block.vr || 0) + Math.sign(block.vx || 1) * 110 * dt : 0,
    rot: block.collapsing ? (block.rot || 0) + (block.vr || 0) * dt : 0,
  }

  if (next.x < 0) {
    next.x = 0
    next.vx = 0
  }
  if (next.x + next.w > arena.w) {
    next.x = arena.w - next.w
    next.vx = 0
  }
  if (next.y < 0) {
    next.y = 0
    next.vy = 0
  }

  if (!next.collapsing) {
    const buried = blocks
      .filter((item) => item.state === 'stacked' && item.key !== next.key)
      .map((item) => ({
        item,
        xHit: overlap(next, item),
        yHit: verticalOverlap(next, item),
      }))
      .filter((hit) => hit.xHit > 4 && hit.yHit > 4)
      .sort((left, right) => left.item.y - right.item.y)
    const seat = buried.find((hit) => hit.xHit >= Math.min(next.w, hit.item.w) * MIN_OVERLAP)
    if (seat && next.vy >= 0) {
      const landed = landOnSurface(
        { ...next, y: seat.item.y - next.h, vy: Math.max(next.vy, 80) },
        [{ ...seat.item, top: seat.item.y }],
        seat.item.y - next.h - 2,
      )
      if (landed) return { block: landed, miss: false }
    }
    const scrape = buried[0]
    if (scrape) {
      const direction = next.x + next.w / 2 < scrape.item.x + scrape.item.w / 2 ? -1 : 1
      next.x = direction < 0 ? scrape.item.x - next.w - 1 : scrape.item.x + scrape.item.w + 1
      next.vx += direction * 70
    }
  }

  const surfaces = surfacesFor(next, blocks, platform)
  const landed = next.collapsing ? null : landOnSurface(next, surfaces, previousY)
  if (landed?.state === 'stacked' && next.vy >= -20) return { block: landed, miss: false }

  const glanced = next.collapsing
    ? null
    : surfaces.find((surface) => {
        const hit = overlap(next, surface)
        const touching = next.y + next.h >= surface.top - 2 && next.y <= surface.top + 8
        return hit > 0 && hit < Math.min(next.w, surface.w) * MIN_OVERLAP && touching
      })
  if (glanced) {
    const direction = next.x + next.w / 2 < glanced.x + glanced.w / 2 ? -1 : 1
    next.vx += direction * 46
    return { block: next, miss: false, glance: true }
  }

  if (next.y + next.h >= arena.h - 4) {
    return {
      block: {
        ...next,
        y: arena.h - next.h - 2,
        state: 'fallen',
        vx: next.vx * 0.35,
        vy: 0,
        vr: (next.vr || 0) * 0.4,
      },
      miss: true,
    }
  }

  return { block: next, miss: false }
}

export function stackedPieces(blocks) {
  return blocks.filter((block) => block.state === 'stacked')
}

export function centerOfMass(blocks) {
  const stacked = stackedPieces(blocks)
  if (!stacked.length) return null
  const mass = stacked.reduce((sum, block) => sum + (block.mass || 1), 0)
  return {
    mass,
    x: stacked.reduce((sum, block) => sum + (block.x + block.w / 2) * (block.mass || 1), 0) / mass,
    y: stacked.reduce((sum, block) => sum + (block.y + block.h / 2) * (block.mass || 1), 0) / mass,
  }
}

export function supportSpan(blocks, platform) {
  const stacked = stackedPieces(blocks).sort((left, right) => right.y - left.y)
  const bottom = stacked[0]
  if (!bottom) return { left: platform.x, right: platform.x + platform.w }
  return { left: bottom.supportX, right: bottom.supportX + bottom.supportW }
}

export function towerLean(blocks, platform) {
  const com = centerOfMass(blocks)
  if (!com) return 0
  const support = supportSpan(blocks, platform)
  const mid = (support.left + support.right) / 2
  const half = Math.max(10, (support.right - support.left) / 2)
  return clamp((com.x - mid) / half, -1.35, 1.35)
}

export function towerIsStable(blocks, platform) {
  const stacked = stackedPieces(blocks).sort((left, right) => right.y - left.y)
  if (stacked.length < 2) return true

  for (let index = 0; index < stacked.length - 1; index += 1) {
    const above = stacked.slice(index)
    const mass = above.reduce((sum, block) => sum + (block.mass || 1), 0)
    const cx = above.reduce((sum, block) => sum + (block.x + block.w / 2) * (block.mass || 1), 0) / mass
    const support =
      index === 0
        ? { left: stacked[0].supportX, right: stacked[0].supportX + stacked[0].supportW }
        : { left: stacked[index].supportX, right: stacked[index].supportX + stacked[index].supportW }
    const inset = Math.max(3, (support.right - support.left) * 0.04)
    if (cx < support.left + inset || cx > support.right - inset) return false
  }

  return true
}

export function impulseTower(motion, block, platform, blocks) {
  const support = supportSpan(blocks, platform)
  const mid = (support.left + support.right) / 2
  const half = Math.max(16, (support.right - support.left) / 2)
  const offset = ((block.x + block.w / 2 - mid) / half) * (block.mass || 1)
  const impact = clamp(Math.abs(block.vy) / 780, 0.45, 1.8)
  return {
    ...motion,
    omega: motion.omega + offset * (34 + impact * 28) + (block.vx || 0) * 0.03,
  }
}

export function stepTowerMotion(motion, blocks, platform, dt, reduced = false) {
  const rest = towerLean(blocks, platform) * 10
  if (reduced) {
    return {
      angle: rest,
      omega: 0,
      tipping: !towerIsStable(blocks, platform) || Math.abs(rest) > TIP_ANGLE,
    }
  }

  let { angle, omega, tipping } = motion
  if (!tipping) {
    omega += (-15 * (angle - rest) - 2.15 * omega) * dt
    angle += omega * dt
    const unstable = stackedPieces(blocks).length >= 2 && !towerIsStable(blocks, platform)
    if (Math.abs(angle) > TIP_ANGLE || unstable) {
      tipping = true
    }
  } else {
    const direction = Math.sign(angle || rest || omega || 1)
    omega += direction * (38 + Math.abs(angle) * 2.4) * dt
    angle += omega * dt
  }

  return { angle, omega, tipping }
}

export function towerHasFallen(motion) {
  return motion.tipping && Math.abs(motion.angle) >= FALL_ANGLE
}

export function poseOnTower(block, platform, angle) {
  if (!angle) {
    return { left: block.x, top: block.y, rotate: 0 }
  }
  const rise = Math.max(0, platform.y - (block.y + block.h))
  const sway = angle * (1 + rise / 170)
  const pivotX = platform.x + platform.w / 2
  const pivotY = platform.y
  const cx = block.x + block.w / 2
  const cy = block.y + block.h / 2
  const rad = (sway * Math.PI) / 180
  const dx = cx - pivotX
  const dy = cy - pivotY
  const rx = dx * Math.cos(rad) - dy * Math.sin(rad)
  const ry = dx * Math.sin(rad) + dy * Math.cos(rad)
  return {
    left: pivotX + rx - block.w / 2,
    top: pivotY + ry - block.h / 2,
    rotate: sway,
  }
}

export function collapseTower(blocks, platform, motion = createMotion()) {
  const direction = Math.sign(motion.angle || towerLean(blocks, platform) || 1)
  const stacked = stackedPieces(blocks).sort((left, right) => left.y - right.y)
  return blocks.map((block) => {
    if (block.state !== 'stacked') return block
    const pose = poseOnTower(block, platform, motion.angle)
    const order = stacked.findIndex((item) => item.key === block.key)
    return {
      ...block,
      x: pose.left,
      y: pose.top,
      state: 'flying',
      collapsing: true,
      vx: direction * (54 + order * 18) + motion.omega * 1.6,
      vy: 10 + order * 16,
      vr: direction * (70 + order * 18),
      rot: pose.rotate,
      squash: 0,
    }
  })
}

export function settleSquash(blocks, dt) {
  const decay = Math.min(1, dt * 7)
  return blocks.map((block) =>
    block.squash ? { ...block, squash: block.squash * (1 - decay) < 0.01 ? 0 : block.squash * (1 - decay) } : block,
  )
}

export function settleFallen(blocks, dt) {
  return blocks.map((block) => {
    if (block.state !== 'fallen') return block
    const vx = (block.vx || 0) * (1 - Math.min(1, dt * 6))
    const vr = (block.vr || 0) * (1 - Math.min(1, dt * 5))
    return {
      ...block,
      vx,
      vr,
      x: block.x + vx * dt,
      rot: (block.rot || 0) + vr * dt,
    }
  })
}

export function towerScore(stackedCount, combo = 0, mode = 'steady') {
  const base = stackedCount * 10 + combo * 5
  return mode === 'moving' ? Math.round(base * 1.5) : base
}

export function sizesAreUnique(pieces = towerPieces) {
  const sizes = pieces.map((piece) => `${piece.w}x${piece.h}`)
  return new Set(sizes).size === pieces.length
}

export function shapesAreNormal(pieces = towerPieces) {
  return pieces.every((piece) => piece.w > piece.h && piece.h >= 28 && piece.h <= 36)
}
