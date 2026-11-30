import { useEffect, useSyncExternalStore } from 'react'

/**
 * Minimal History-API router (no dependency).
 * Routes are relative to Vite's BASE_URL (e.g. "/initiatives/").
 * GitHub Pages deep links work because the build copies index.html → 404.html.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '') // "/initiatives"

function currentRoute() {
  let path = window.location.pathname
  if (path.startsWith(BASE)) path = path.slice(BASE.length)
  return path.replace(/^\/+|\/+$/g, '') // "" for home, "compensation-benefits-report" for pages
}

function subscribe(callback) {
  window.addEventListener('popstate', callback)
  return () => window.removeEventListener('popstate', callback)
}

export function useRoute() {
  return useSyncExternalStore(subscribe, currentRoute)
}

export function hrefFor(route = '') {
  return `${BASE}/${route}`
}

export function navigate(route = '') {
  const href = hrefFor(route)
  if (href !== window.location.pathname) {
    window.history.pushState({}, '', href)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }
  window.scrollTo({ top: 0 })
}

/** onClick handler for <a href={hrefFor(route)}> so modified clicks still open new tabs. */
export function linkHandler(route, before) {
  return (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    before?.()
    navigate(route)
  }
}

export function useDocumentTitle(title) {
  useEffect(() => {
    const previous = document.title
    document.title = title
    return () => {
      document.title = previous
    }
  }, [title])
}
