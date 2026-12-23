import { useSyncExternalStore } from 'react'

// Hash routes, so any static host can serve the site without rewrite rules.
const subscribe = (notify) => {
  window.addEventListener('hashchange', notify)
  return () => window.removeEventListener('hashchange', notify)
}
const getPath = () => window.location.hash.replace(/^#/, '') || '/'

export const usePath = () => useSyncExternalStore(subscribe, getPath)
export const navigate = (path) => {
  window.location.hash = path
}
