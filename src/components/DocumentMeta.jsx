import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getProject, profile } from '../data/site.js'

const pages = {
  '/': {
    title: `${profile.name} · ${profile.role}`,
    description: profile.intro,
  },
  '/universe': {
    title: `${profile.name} · Universe`,
    description: 'Explore Bianca Miller’s projects, recruiter profile, and contact paths in an interactive universe.',
  },
  '/stack': {
    title: `${profile.name} · Stack`,
    description: 'Play a short stacking game: grab a block, throw it, and keep the tower up.',
  },
  '/recruiter': {
    title: `${profile.name} · Recruiter profile`,
    description: `${profile.name} is a ${profile.role.toLowerCase()} in ${profile.location}. CV, projects, education, GitHub, and a connect form.`,
  },
  '/work': {
    title: `${profile.name} · Work`,
    description: 'Live products, secure prototypes, and supporting engineering projects.',
  },
  '/constellation': {
    title: `${profile.name} · Engineering constellation`,
    description: 'A map of projects, technologies, and the concepts that connect them.',
  },
  '/about': {
    title: `${profile.name} · About`,
    description: profile.summary,
  },
  '/contact': {
    title: `${profile.name} · Contact`,
    description: `Send ${profile.name} a message about graduate software engineering roles.`,
  },
}

function setTag(selector, create, attr, value) {
  let element = document.querySelector(selector)
  if (!element) {
    element = create()
    document.head.appendChild(element)
  }
  element.setAttribute(attr, value)
}

export default function DocumentMeta() {
  const location = useLocation()

  useEffect(() => {
    const projectMatch = location.pathname.match(/^\/work\/([^/]+)$/)
    const project = projectMatch ? getProject(projectMatch[1]) : null
    const page = project
      ? {
          title: `${project.title} · ${profile.name}`,
          description: project.summary,
        }
      : pages[location.pathname] || pages['/']
    const url = `${profile.site}${location.pathname === '/' ? '/' : location.pathname}`

    document.title = page.title
    setTag('meta[name="description"]', () => {
      const meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      return meta
    }, 'content', page.description)
    setTag('link[rel="canonical"]', () => {
      const link = document.createElement('link')
      link.setAttribute('rel', 'canonical')
      return link
    }, 'href', url)
    setTag('meta[property="og:url"]', () => {
      const meta = document.createElement('meta')
      meta.setAttribute('property', 'og:url')
      return meta
    }, 'content', url)
    setTag('meta[property="og:title"]', () => {
      const meta = document.createElement('meta')
      meta.setAttribute('property', 'og:title')
      return meta
    }, 'content', page.title)
    setTag('meta[property="og:description"]', () => {
      const meta = document.createElement('meta')
      meta.setAttribute('property', 'og:description')
      return meta
    }, 'content', page.description)
  }, [location.pathname])

  return null
}
