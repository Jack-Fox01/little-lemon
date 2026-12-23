import { useSyncExternalStore } from 'react'
import { placeBooking } from './booking.js'

// Bookings are kept in this browser's localStorage. To share them between
// visitors, replace read() and write() with calls to a server.
const KEY = 'little-lemon:bookings'
const EMPTY = []
const listeners = new Set()
let cachedText = null
let cachedList = EMPTY

function read() {
  let text = null
  try {
    text = localStorage.getItem(KEY)
  } catch {
    return EMPTY
  }
  if (text !== cachedText) {
    cachedText = text
    try {
      const parsed = JSON.parse(text)
      cachedList = Array.isArray(parsed) ? parsed : EMPTY
    } catch {
      cachedList = EMPTY
    }
  }
  return cachedList
}

function write(bookings) {
  try {
    localStorage.setItem(KEY, JSON.stringify(bookings))
  } catch {
    return false
  }
  listeners.forEach((notify) => notify())
  return true
}

function subscribe(notify) {
  listeners.add(notify)
  window.addEventListener('storage', notify)
  return () => {
    listeners.delete(notify)
    window.removeEventListener('storage', notify)
  }
}

export const useBookings = () => useSyncExternalStore(subscribe, read)

const STORAGE_ERROR = 'Your browser blocked saving. Allow site data for this page, then try again.'

export function saveBooking(form, now = new Date()) {
  const result = placeBooking(read(), form, now)
  if (result.errors) return result
  return write(result.bookings) ? result : { errors: { form: STORAGE_ERROR } }
}

export function cancelBooking(id) {
  return write(read().filter((b) => b.id !== id))
}
