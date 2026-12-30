export const architectLayers = [
  {
    id: 'frontend',
    label: 'Frontend',
    hint: 'What the visitor sees and uses.',
  },
  {
    id: 'backend',
    label: 'Backend',
    hint: 'Where requests, rules, and application logic run.',
  },
  {
    id: 'database',
    label: 'Database',
    hint: 'Where the application keeps its lasting data.',
  },
  {
    id: 'deployment',
    label: 'Deployment',
    hint: 'How the finished application is packaged and run.',
  },
]

export const architectOptions = {
  frontend: [
    { id: 'react', label: 'React', detail: 'Component UI for interactive products.' },
    { id: 'material-ui', label: 'Material UI', detail: 'React interface built from a shared component system.' },
    { id: 'html-css', label: 'HTML and CSS', detail: 'A lighter interface when a full component app is more than the product needs.' },
  ],
  backend: [
    { id: 'express', label: 'Express', detail: 'Node API for payments, orders, and server-side rules.' },
    { id: 'fastapi', label: 'FastAPI', detail: 'Python API suited to data and model-backed services.' },
    { id: 'flask', label: 'Flask', detail: 'Python web app with explicit routes and server checks.' },
    { id: 'nodejs', label: 'Node.js', detail: 'JavaScript runtime for APIs and live connections.' },
  ],
  database: [
    { id: 'firestore', label: 'Firestore', detail: 'Hosted documents for catalogues, events, and live reads.' },
    { id: 'postgresql', label: 'PostgreSQL', detail: 'Relational store for structured records and queries.' },
    { id: 'sqlite', label: 'SQLite', detail: 'A compact relational database for a focused prototype.' },
  ],
  deployment: [
    { id: 'docker', label: 'Docker', detail: 'Containers that keep the app and its services together.' },
    { id: 'firebase-hosting', label: 'Firebase Hosting', detail: 'Hosted frontend with a managed backend nearby.' },
    { id: 'static-hosting', label: 'Static hosting', detail: 'A built frontend served as files, with APIs elsewhere.' },
  ],
}

export const architectServices = [
  { id: 'auth', label: 'Authentication', detail: 'Sign-in before private actions.' },
  { id: 'stripe', label: 'Stripe', detail: 'Checkout stays on a payment service, with secrets on the server.' },
  { id: 'websockets', label: 'WebSockets', detail: 'Live updates between people in the same session.' },
  { id: 'redis', label: 'Redis', detail: 'Fast shared state for presence, queues, or cache.' },
  { id: 'sklearn', label: 'scikit-learn', detail: 'A model or analysis step behind the API.' },
]

export const exampleStacks = [
  {
    id: 'ai',
    label: 'AI application',
    summary: 'A React interface asks a FastAPI service for a model result, then stores the request and outcome.',
    selection: {
      frontend: 'react',
      backend: 'fastapi',
      database: 'postgresql',
      deployment: 'docker',
      services: ['sklearn', 'auth'],
    },
  },
  {
    id: 'ecommerce',
    label: 'E-commerce platform',
    summary: 'A React shop reads a catalogue, sends checkout to the server, and keeps orders behind authentication.',
    selection: {
      frontend: 'react',
      backend: 'express',
      database: 'firestore',
      deployment: 'firebase-hosting',
      services: ['stripe', 'auth'],
    },
  },
  {
    id: 'collab',
    label: 'Real-time collaboration tool',
    summary: 'A React workspace talks to Node.js, keeps shared documents in PostgreSQL, and pushes live changes over WebSockets.',
    selection: {
      frontend: 'react',
      backend: 'nodejs',
      database: 'postgresql',
      deployment: 'docker',
      services: ['websockets', 'redis', 'auth'],
    },
  },
]

export const missions = [
  {
    id: 'shop',
    label: 'Live shop',
    brief: 'Catalogue, checkout, sign-in.',
    target: exampleStacks[1].selection,
  },
  {
    id: 'collab',
    label: 'Live collab',
    brief: 'Shared room, live updates.',
    target: exampleStacks[2].selection,
  },
  {
    id: 'model',
    label: 'Model lab',
    brief: 'Ask a model, keep the run.',
    target: exampleStacks[0].selection,
  },
]

export function missionNeeds(mission) {
  const target = mission.target
  return [
    target.frontend,
    target.backend,
    target.database,
    target.deployment,
    ...(target.services || []),
  ].filter(Boolean)
}

export function scoreMission(mission, ids) {
  const needed = missionNeeds(mission)
  const hits = needed.filter((id) => ids.includes(id))
  const extras = ids.filter((id) => !needed.includes(id))
  const complete = hits.length === needed.length && extras.length === 0
  const stars = complete ? 3 : hits.length === needed.length ? 2 : hits.length >= Math.ceil(needed.length / 2) ? 1 : 0
  const score = Math.max(0, hits.length * 10 - extras.length * 3)

  return {
    needed: needed.length,
    hits: hits.length,
    extras: extras.length,
    complete,
    stars,
    score,
    status: complete ? 'Clear.' : ids.length ? `${hits.length} / ${needed.length}` : 'Match the brief.',
    tone: complete ? 'ready' : extras.length ? 'warn' : 'build',
  }
}

export const emptySelection = {
  frontend: null,
  backend: null,
  database: null,
  deployment: null,
  services: [],
}

export const techBlocks = [
  ...architectLayers.flatMap((layer) =>
    architectOptions[layer.id].map((option) => ({
      ...option,
      layer: layer.id,
      layerLabel: layer.label,
    })),
  ),
  ...architectServices.map((service) => ({
    ...service,
    layer: 'service',
    layerLabel: 'Service',
  })),
]

export function selectionFromStack(ids) {
  const selection = { ...emptySelection, services: [] }
  ids.forEach((id) => {
    const block = techBlocks.find((item) => item.id === id)
    if (!block) return
    if (block.layer === 'service') {
      if (!selection.services.includes(id)) selection.services.push(id)
      return
    }
    selection[block.layer] = id
  })
  return selection
}

export function stackFromSelection(selection) {
  return [
    selection.frontend,
    selection.backend,
    selection.database,
    selection.deployment,
    ...(selection.services || []),
  ].filter(Boolean)
}

export function observeStack(ids) {
  const selection = selectionFromStack(ids)
  const architecture = buildArchitecture(selection)
  const notes = []

  if (!ids.length) {
    return { architecture, observation: 'Drop blocks here.', tone: 'idle' }
  }

  if (selection.services.includes('stripe') && !selection.backend) {
    notes.push('Stripe needs a backend.')
  }
  if (
    selection.services.includes('websockets') &&
    selection.backend &&
    !['nodejs', 'express'].includes(selection.backend)
  ) {
    notes.push('Live updates fit Node.js or Express.')
  }
  if (
    selection.services.includes('sklearn') &&
    selection.backend &&
    !['fastapi', 'flask'].includes(selection.backend)
  ) {
    notes.push('The model sits best behind FastAPI or Flask.')
  }
  if (selection.frontend && selection.database && !selection.backend) {
    notes.push('The interface still needs a backend.')
  }

  if (architecture.complete) {
    return {
      architecture,
      observation: notes[0] || architecture.summary,
      tone: notes.length ? 'warn' : 'ready',
    }
  }

  return {
    architecture,
    observation: notes[0] || 'Need frontend, backend, data, deploy.',
    tone: 'build',
  }
}

function optionById(layer, id) {
  return architectOptions[layer]?.find((item) => item.id === id) || null
}

function serviceById(id) {
  return architectServices.find((item) => item.id === id) || null
}

export function buildArchitecture(selection) {
  const nodes = [
    { id: 'visitor', label: 'Visitor', detail: 'A person opens the application.', kind: 'actor' },
  ]
  const links = []

  const frontend = optionById('frontend', selection.frontend)
  const backend = optionById('backend', selection.backend)
  const database = optionById('database', selection.database)
  const deployment = optionById('deployment', selection.deployment)
  const services = (selection.services || []).map(serviceById).filter(Boolean)

  if (frontend) {
    nodes.push({ id: 'frontend', label: frontend.label, detail: frontend.detail, kind: 'layer' })
    links.push({ from: 'visitor', to: 'frontend', label: 'Uses' })
  }

  if (backend) {
    nodes.push({ id: 'backend', label: backend.label, detail: backend.detail, kind: 'layer' })
    links.push({
      from: frontend ? 'frontend' : 'visitor',
      to: 'backend',
      label: 'Requests',
    })
  }

  if (database) {
    nodes.push({ id: 'database', label: database.label, detail: database.detail, kind: 'layer' })
    links.push({
      from: backend ? 'backend' : frontend ? 'frontend' : 'visitor',
      to: 'database',
      label: 'Reads and writes',
    })
  }

  services.forEach((service) => {
    nodes.push({ id: service.id, label: service.label, detail: service.detail, kind: 'service' })
    links.push({
      from: backend ? 'backend' : frontend ? 'frontend' : 'visitor',
      to: service.id,
      label: 'Calls',
    })
  })

  if (deployment) {
    nodes.push({ id: 'deployment', label: deployment.label, detail: deployment.detail, kind: 'deploy' })
    const hosted = backend ? 'backend' : frontend ? 'frontend' : 'visitor'
    links.push({ from: 'deployment', to: hosted, label: 'Runs' })
  }

  const complete = Boolean(frontend && backend && database && deployment)

  return {
    nodes,
    links,
    complete,
    summary: complete
      ? `${frontend.label} → ${backend.label} → ${database.label} · ${deployment.label}`
      : 'Need frontend, backend, data, deploy.',
  }
}
