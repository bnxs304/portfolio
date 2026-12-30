const aliases = {
  react: 'react',
  vite: 'vite',
  firebase: 'firebase',
  firestore: 'firestore',
  express: 'express',
  stripe: 'stripe',
  'material-ui': 'material-ui',
  python: 'python',
  flask: 'flask',
  sqlite: 'sqlite',
  pytest: 'pytest',
  'owasp-zap': 'owasp-zap',
  electron: 'electron',
  'node-js': 'nodejs',
  nodejs: 'nodejs',
  html: 'html',
  css: 'css',
  javascript: 'javascript',
  'user-testing': 'user-testing',
  dask: 'dask',
  pandas: 'pandas',
  'scikit-learn': 'sklearn',
  sklearn: 'sklearn',
  'html-and-css': 'html-css',
  'html-css': 'html-css',
  fastapi: 'fastapi',
  postgresql: 'postgresql',
  docker: 'docker',
  'firebase-hosting': 'firebase',
  'static-hosting': 'static',
  authentication: 'auth',
  auth: 'auth',
  websockets: 'websockets',
  redis: 'redis',
  cpp: 'cpp',
  'c-c': 'cpp',
  'c-c-plus-plus': 'cpp',
  django: 'django',
  'three-js': 'threejs',
  threejs: 'threejs',
  php: 'php',
  vercel: 'vercel',
}

export function skillKey(value) {
  const slug = String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
  return aliases[slug] || slug
}

export const skillIconNames = [...new Set(Object.values(aliases))]
