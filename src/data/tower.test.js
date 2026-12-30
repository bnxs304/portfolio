import test from 'node:test'
import assert from 'node:assert/strict'
import {
  centerOfMass,
  collapseTower,
  createBlocks,
  createMotion,
  impulseTower,
  landOnSurface,
  layoutYard,
  overlap,
  pieceMass,
  platformBox,
  shapesAreNormal,
  shiftStacked,
  sizesAreUnique,
  stepFlying,
  stepHeld,
  stepTowerMotion,
  throwVelocity,
  towerHasFallen,
  towerIsStable,
  towerPieces,
  towerScore,
  fluentPieceIds,
} from './tower.js'

test('every tower block has a unique size', () => {
  assert.equal(sizesAreUnique(), true)
  assert.ok(towerPieces.length >= 18)
  assert.ok(towerPieces.some((piece) => piece.label === 'C/C++'))
  assert.ok(towerPieces.some((piece) => piece.label === 'Django'))
  assert.ok(towerPieces.some((piece) => piece.label === 'PHP'))
  assert.ok(towerPieces.some((piece) => piece.label === 'Vercel'))
})

test('the most familiar set is a subset of the tower pieces', () => {
  const ids = new Set(towerPieces.map((piece) => piece.id))
  assert.ok(fluentPieceIds.length >= 8)
  assert.ok(fluentPieceIds.every((id) => ids.has(id)))
  assert.equal(createBlocks({ w: 720 }, fluentPieceIds).length, fluentPieceIds.length)
})

test('tower blocks are normal rectangles', () => {
  assert.equal(shapesAreNormal(), true)
  assert.ok(towerPieces.every((piece) => piece.w > 0 && piece.h > 0))
})

test('the yard lays out every unused block', () => {
  const laid = layoutYard(createBlocks({ w: 720 }), { w: 720, h: 680 })
  assert.equal(laid.length, towerPieces.length)
  assert.ok(laid.every((block) => block.state === 'yard'))
  assert.ok(laid.every((block) => block.x >= 0 && block.y >= 0))
})

test('the yard stays clear of the pad on a phone-sized arena', () => {
  const arena = { w: 358, h: 540 }
  const laid = layoutYard(createBlocks(arena), arena)
  const plate = platformBox(arena)
  const yardBottom = Math.max(...laid.map((block) => block.y + block.h))
  assert.ok(laid.every((block) => block.x >= 0 && block.x + block.w <= arena.w))
  assert.ok(yardBottom < plate.y - 72)
})

test('a wide arena scales blocks up and keeps the yard on screen', () => {
  const arena = { w: 1140, h: 820 }
  const blocks = createBlocks(arena)
  const laid = layoutYard(blocks, arena)
  assert.ok(blocks[0].w > towerPieces[0].w)
  assert.ok(laid.every((block) => block.x >= 0 && block.x + block.w <= arena.w))
})

test('the pad stays centred in steady mode', () => {
  const arena = { w: 720, h: 680 }
  const plate = platformBox(arena)
  assert.equal(Math.round(plate.x), Math.round((arena.w - plate.w) / 2))
  assert.equal(platformBox(arena, 0, 'steady').x, platformBox(arena, 2, 'steady').x)
})

test('moving mode slides the platform over time', () => {
  const arena = { w: 720, h: 680 }
  const start = platformBox(arena, 0, 'moving')
  const later = platformBox(arena, 1.2, 'moving')
  assert.notEqual(Math.round(start.x), Math.round(later.x))
})

test('stacked blocks ride the moving platform', () => {
  const moved = shiftStacked([{ state: 'stacked', x: 40, supportX: 44, w: 80 }], 12)
  assert.equal(moved[0].x, 52)
  assert.equal(moved[0].supportX, 56)
})

test('a throw keeps the last pointer speed', () => {
  const velocity = throwVelocity([
    { x: 10, y: 10, t: 0 },
    { x: 40, y: 0, t: 50 },
  ])
  assert.ok(velocity.vx > 0)
  assert.ok(velocity.vy < 0)
})

test('a heavier block leaves the hand more slowly', () => {
  const samples = [
    { x: 10, y: 10, t: 0 },
    { x: 28, y: 10, t: 50 },
  ]
  const light = throwVelocity(samples, 0.8)
  const heavy = throwVelocity(samples, 2.4)
  assert.ok(Math.abs(heavy.vx) < Math.abs(light.vx))
})

test('larger blocks carry more mass', () => {
  assert.ok(pieceMass(132, 30) > pieceMass(52, 32))
})

test('a held block sags under arena gravity', () => {
  const block = {
    ...createBlocks({ w: 640 })[0],
    x: 120,
    y: 80,
    state: 'held',
  }
  const next = stepHeld(block, 120, 80, 0.05)
  assert.ok(next.y > block.y)
  assert.ok(next.vy > 0)
})

test('a heavier held block sags more than a light one', () => {
  const pieces = createBlocks({ w: 640 })
  const light = { ...pieces.find((piece) => piece.w < 70), x: 100, y: 80, state: 'held' }
  const heavy = { ...pieces.find((piece) => piece.w > 120), x: 100, y: 80, state: 'held' }
  const lightNext = stepHeld(light, 100, 80, 0.08)
  const heavyNext = stepHeld(heavy, 100, 80, 0.08)
  assert.ok(heavyNext.y - heavy.y > lightNext.y - light.y)
})

test('a block that sinks into the tower lands on the top piece', () => {
  const arena = { w: 640, h: 620 }
  const platform = platformBox(arena)
  const base = {
    ...createBlocks({ w: 640 })[0],
    x: platform.x + 40,
    y: platform.y - 34,
    state: 'stacked',
    supportX: platform.x + 40,
    supportW: 118,
  }
  const top = {
    ...createBlocks({ w: 640 })[1],
    x: platform.x + 34,
    y: base.y - 32,
    state: 'stacked',
    supportX: platform.x + 34,
    supportW: 118,
  }
  const drop = {
    ...createBlocks({ w: 640 })[2],
    x: platform.x + 48,
    y: top.y + 10,
    vy: 220,
    state: 'flying',
  }
  const result = stepFlying(drop, 0.016, arena, [base, top, drop], platform)
  assert.equal(result.block.state, 'stacked')
  assert.equal(Math.round(result.block.y), Math.round(top.y - drop.h))
})

test('a block can land on the platform', () => {
  const platform = platformBox({ w: 640, h: 620 })
  const block = {
    ...createBlocks({ w: 640 })[0],
    x: platform.x + 10,
    y: platform.y - 34,
  }
  const landed = landOnSurface(block, [{ ...platform, top: platform.y }])
  assert.ok(landed)
  assert.equal(landed.state, 'stacked')
})

test('a glancing hit does not count as a landing', () => {
  const platform = platformBox({ w: 640, h: 620 })
  const block = {
    ...createBlocks({ w: 640 })[0],
    x: platform.x + platform.w - 12,
    y: platform.y - 34,
  }
  const landed = landOnSurface(block, [{ ...platform, top: platform.y }])
  assert.equal(landed, null)
})

test('a glancing hit slides off and stays in flight', () => {
  const arena = { w: 640, h: 620 }
  const platform = platformBox(arena)
  const block = {
    ...createBlocks({ w: 640 })[0],
    x: platform.x + platform.w - 12,
    y: platform.y - 34,
    vy: 280,
    state: 'flying',
  }
  const result = stepFlying(block, 0.016, arena, [block], platform)
  assert.equal(result.block.state, 'flying')
  assert.equal(result.glance, true)
  assert.equal(result.miss, false)
})

test('a flying block that hits the floor misses', () => {
  const arena = { w: 640, h: 620 }
  const platform = platformBox(arena)
  const block = {
    ...createBlocks({ w: 640 })[0],
    x: 8,
    y: 600,
    vy: 400,
    state: 'flying',
  }
  const result = stepFlying(block, 0.05, arena, [block], platform)
  assert.equal(result.miss, true)
})

test('a wall stops a block without bouncing it back', () => {
  const arena = { w: 640, h: 620 }
  const platform = platformBox(arena)
  const block = {
    ...createBlocks({ w: 640 })[0],
    x: 4,
    y: 180,
    vx: -320,
    vy: 40,
    state: 'flying',
  }
  const result = stepFlying(block, 0.05, arena, [block], platform)
  assert.equal(result.block.x, 0)
  assert.equal(result.block.vx, 0)
})

test('an off-centre landing stays on the tower', () => {
  const platform = platformBox({ w: 640, h: 620 })
  const block = {
    ...createBlocks({ w: 640 })[0],
    x: platform.x + platform.w - 50,
    y: platform.y - 34,
    vy: 420,
  }
  const landed = landOnSurface(block, [{ ...platform, top: platform.y }])
  assert.ok(landed)
  assert.equal(landed.state, 'stacked')
})

test('flying blocks keep their face upright', () => {
  const arena = { w: 640, h: 620 }
  const platform = platformBox(arena)
  const block = {
    ...createBlocks({ w: 640 })[0],
    x: 80,
    y: 120,
    vx: 240,
    vy: -80,
    rot: 18,
    state: 'flying',
  }
  const result = stepFlying(block, 0.05, arena, [block], platform)
  assert.equal(result.block.rot, 0)
})

test('a collapsing block tumbles as it falls', () => {
  const arena = { w: 640, h: 620 }
  const platform = platformBox(arena)
  const block = {
    ...createBlocks({ w: 640 })[0],
    x: 180,
    y: 220,
    vx: 80,
    vy: 40,
    vr: 90,
    rot: 4,
    collapsing: true,
    state: 'flying',
  }
  const result = stepFlying(block, 0.05, arena, [block], platform)
  assert.notEqual(result.block.rot, 4)
})

test('a centred tower stays balanced', () => {
  const platform = platformBox({ w: 640, h: 620 })
  const blocks = [
    {
      state: 'stacked',
      x: platform.x + 20,
      y: platform.y - 34,
      w: 118,
      h: 34,
      mass: 1.8,
      supportX: platform.x + 20,
      supportW: 118,
    },
    {
      state: 'stacked',
      x: platform.x + 36,
      y: platform.y - 64,
      w: 80,
      h: 30,
      mass: 1.1,
      supportX: platform.x + 36,
      supportW: 80,
    },
  ]
  assert.equal(towerIsStable(blocks, platform), true)
  assert.ok(centerOfMass(blocks).x > platform.x)
})

test('a wide block can sit centred on a narrower one', () => {
  const platform = platformBox({ w: 640, h: 620 })
  const blocks = [
    {
      state: 'stacked',
      x: platform.x + 80,
      y: platform.y - 28,
      w: 60,
      h: 28,
      mass: 0.8,
      supportX: platform.x + 80,
      supportW: 60,
    },
    {
      state: 'stacked',
      x: platform.x + 44,
      y: platform.y - 58,
      w: 132,
      h: 30,
      mass: 1.8,
      supportX: platform.x + 80,
      supportW: 60,
    },
  ]
  assert.equal(towerIsStable(blocks, platform), true)
})

test('an overhanging tower tips and falls', () => {
  const platform = platformBox({ w: 640, h: 620 })
  const blocks = [
    {
      state: 'stacked',
      x: platform.x + 10,
      y: platform.y - 34,
      w: 70,
      h: 34,
      mass: 1.1,
      supportX: platform.x + 10,
      supportW: 70,
    },
    {
      state: 'stacked',
      x: platform.x + 52,
      y: platform.y - 70,
      w: 120,
      h: 36,
      mass: 2.2,
      supportX: platform.x + 52,
      supportW: 28,
    },
  ]
  assert.equal(towerIsStable(blocks, platform), false)
  const fallen = collapseTower(blocks, platform, { angle: 18, omega: 24, tipping: true })
  assert.ok(fallen.every((block) => block.state === 'flying'))
  assert.ok(fallen.every((block) => block.collapsing))
  assert.ok(fallen.some((block) => Math.abs(block.vr) > 0))
})

test('an off-centre landing makes the tower wobble', () => {
  const platform = platformBox({ w: 640, h: 620 })
  const blocks = [
    {
      state: 'stacked',
      x: platform.x + 70,
      y: platform.y - 34,
      w: 118,
      h: 34,
      mass: 1.8,
      vx: 40,
      vy: 520,
      supportX: platform.x + 70,
      supportW: 90,
    },
  ]
  const motion = impulseTower(createMotion(), blocks[0], platform, blocks)
  assert.notEqual(motion.omega, 0)
})

test('a settled tower eases back toward its rest lean', () => {
  const platform = platformBox({ w: 640, h: 620 })
  const blocks = [
    {
      state: 'stacked',
      x: platform.x + 40,
      y: platform.y - 34,
      w: 118,
      h: 34,
      mass: 1.8,
      supportX: platform.x + 40,
      supportW: 118,
    },
  ]
  let motion = { angle: 8, omega: 0, tipping: false }
  for (let step = 0; step < 50; step += 1) {
    motion = stepTowerMotion(motion, blocks, platform, 0.016)
  }
  assert.ok(Math.abs(motion.angle) < 8)
  assert.equal(motion.tipping, false)
})

test('a tipping tower falls once the angle grows', () => {
  const motion = { angle: 36, omega: 20, tipping: true }
  assert.equal(towerHasFallen(motion), true)
})

test('overlap measures the shared span', () => {
  assert.equal(overlap({ x: 0, w: 10 }, { x: 6, w: 10 }), 4)
})

test('score grows with height and combo', () => {
  assert.equal(towerScore(3, 2, 'steady'), 40)
  assert.equal(towerScore(3, 2, 'moving'), 60)
})
