import test from 'node:test'
import assert from 'node:assert/strict'
import {
  buildArchitecture,
  exampleStacks,
  missionNeeds,
  missions,
  observeStack,
  scoreMission,
  stackFromSelection,
} from './architect.js'

test('example stacks cover AI, e-commerce, and real-time collaboration', () => {
  assert.deepEqual(
    exampleStacks.map((stack) => stack.id),
    ['ai', 'ecommerce', 'collab'],
  )
})

test('a complete stack generates a visitor-to-deployment architecture', () => {
  const architecture = buildArchitecture(exampleStacks[0].selection)
  assert.equal(architecture.complete, true)
  assert.ok(architecture.nodes.some((node) => node.label === 'React'))
  assert.ok(architecture.nodes.some((node) => node.label === 'FastAPI'))
  assert.ok(architecture.nodes.some((node) => node.label === 'PostgreSQL'))
  assert.ok(architecture.nodes.some((node) => node.label === 'Docker'))
  assert.match(architecture.summary, /React → FastAPI → PostgreSQL/)
})

test('stacking a full example produces a ready observation', () => {
  const result = observeStack(stackFromSelection(exampleStacks[0].selection))
  assert.equal(result.tone, 'ready')
  assert.match(result.observation, /React → FastAPI/)
})

test('Stripe without a backend produces a warning', () => {
  const result = observeStack(['react', 'stripe'])
  assert.equal(result.tone, 'build')
  assert.equal(result.observation, 'Stripe needs a backend.')
})

test('an incomplete stack stays incomplete', () => {
  const architecture = buildArchitecture({
    frontend: 'react',
    backend: null,
    database: null,
    deployment: null,
    services: [],
  })
  assert.equal(architecture.complete, false)
})

test('a matching mission stack clears with three stars', () => {
  const mission = missions[0]
  const result = scoreMission(mission, missionNeeds(mission))
  assert.equal(result.complete, true)
  assert.equal(result.stars, 3)
  assert.equal(result.status, 'Clear.')
})

test('an extra tool keeps a full match from a perfect clear', () => {
  const mission = missions[0]
  const result = scoreMission(mission, [...missionNeeds(mission), 'redis'])
  assert.equal(result.complete, false)
  assert.equal(result.stars, 2)
})

