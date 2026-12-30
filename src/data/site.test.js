import test from 'node:test'
import assert from 'node:assert/strict'
import {
  flagshipProjects,
  getProject,
  profile,
  projects,
  skillNodes,
  teamwork,
  universeBodies,
} from './site.js'
import { skillKey, skillIconNames } from './skillIcons.js'

test('recruiter profile includes CV, GitHub, LinkedIn, and contact details', () => {
  assert.equal(profile.cv, '/Bianca-Miller-CV.pdf')
  assert.match(profile.github, /github.com\/bnxs304/)
  assert.match(profile.linkedin, /linkedin.com\/in\/bmillerdev/)
  assert.match(profile.email, /@/)
  assert.equal(profile.site, 'https://bmiller.live')
})

test('flagship projects have decision logs and architecture', () => {
  assert.equal(flagshipProjects.length, 3)
  for (const project of flagshipProjects) {
    assert.equal(project.log.length, 6)
    assert.ok(project.architecture.length >= 3)
    assert.ok(project.testing.length >= 3)
  }
})

test('live flagship projects expose a public demo', () => {
  assert.equal(getProject('fan-x-charms').live, 'https://www.fanxcharms.com')
  assert.equal(getProject('aniarchive').live, 'https://www.theaniarchive.com')
})

test('the portfolio project exposes the public domain', () => {
  assert.equal(getProject('portfolio').live, 'https://bmiller.live')
  assert.match(getProject('portfolio').note, /bmiller\.live/)
})

test('every project has a unique slug', () => {
  const slugs = projects.map((project) => project.slug)
  assert.equal(new Set(slugs).size, slugs.length)
})

test('the portfolio project describes the discovery map and Stack game', () => {
  const project = getProject('portfolio')
  assert.ok(project)
  assert.equal(project.featured, true)
  assert.match(project.summary, /discovery map/i)
  assert.match(project.built.join(' '), /Stack/)
  assert.ok(project.gallery.length >= 2)
})

test('universe planets have unique ids and destinations', () => {
  const ids = universeBodies.map((body) => body.id)
  assert.equal(new Set(ids).size, ids.length)
  assert.ok(universeBodies.every((body) => body.href.startsWith('/')))
  assert.ok(universeBodies.every((body) => body.kind === 'work' || body.kind === 'site'))
  assert.ok(
    universeBodies
      .filter((body) => body.kind === 'work')
      .every((body) => body.orbit < 5.6),
  )
  assert.ok(
    universeBodies
      .filter((body) => body.kind === 'site')
      .every((body) => body.orbit > 5.6),
  )
})

test('teamwork covers the front-door project and cycling through roles', () => {
  assert.match(teamwork.lead, /face identification/i)
  assert.match(teamwork.points.join(' '), /cycled through project roles/i)
})

test('every listed skill maps to an icon', () => {
  for (const skill of skillNodes) {
    assert.ok(skillIconNames.includes(skillKey(skill.label)), skill.label)
  }
})

test('skills and tools include C/C++, Django, Vercel, and PHP', () => {
  const labels = skillNodes.map((skill) => skill.label)
  for (const label of ['C/C++', 'Django', 'Vercel', 'PHP']) {
    assert.ok(labels.includes(label), label)
  }
})
