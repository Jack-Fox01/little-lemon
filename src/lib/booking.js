// Booking rules. Pure functions: no React, no storage, no hidden clock.

export const AREAS = [
  { id: 'dining', label: 'Dining room' },
  { id: 'terrace', label: 'Terrace' },
]

export const TABLES = [
  { id: 'D1', area: 'dining', seats: 2 },
  { id: 'D2', area: 'dining', seats: 2 },
  { id: 'D3', area: 'dining', seats: 2 },
  { id: 'D4', area: 'dining', seats: 4 },
  { id: 'D5', area: 'dining', seats: 4 },
  { id: 'D6', area: 'dining', seats: 6 },
  { id: 'D7', area: 'dining', seats: 8 },
  { id: 'T1', area: 'terrace', seats: 2 },
  { id: 'T2', area: 'terrace', seats: 2 },
  { id: 'T3', area: 'terrace', seats: 4 },
  { id: 'T4', area: 'terrace', seats: 6 },
]

// Index is Date#getDay(): 0 is Sunday. Times are minutes after midnight.
export const HOURS = [
  { open: 12 * 60, close: 21 * 60 },
  null,
  { open: 17 * 60, close: 22 * 60 },
  { open: 17 * 60, close: 22 * 60 },
  { open: 17 * 60, close: 22 * 60 },
  { open: 12 * 60, close: 23 * 60 },
  { open: 12 * 60, close: 23 * 60 },
]

export const OCCASIONS = ['Birthday', 'Anniversary', 'Engagement', 'Business meal', 'Other']
export const SEATING_MINUTES = 90
export const SLOT_STEP = 30
export const NOTICE_MINUTES = 60
export const DAYS_AHEAD = 60
export const MAX_PARTY = 8

const pad = (n) => String(n).padStart(2, '0')

// Dates are local 'YYYY-MM-DD' strings. toISOString() would shift the day in
// some time zones, so it is not used.
export function toDateKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function parseDateKey(key) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key ?? '')
  if (!match) return null
  const date = new Date(+match[1], +match[2] - 1, +match[3])
  return toDateKey(date) === key ? date : null
}

export function addDays(key, days) {
  const date = parseDateKey(key)
  date.setDate(date.getDate() + days)
  return toDateKey(date)
}

export function formatDate(key) {
  return parseDateKey(key).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}

export function formatTime(minutes) {
  const hour = Math.floor(minutes / 60)
  return `${hour % 12 || 12}:${pad(minutes % 60)} ${hour < 12 ? 'AM' : 'PM'}`
}

export const areaLabel = (id) => AREAS.find((area) => area.id === id)?.label ?? id
export const guests = (n) => `${n} ${n === 1 ? 'guest' : 'guests'}`

export function hoursFor(key) {
  const date = parseDateKey(key)
  return date ? HOURS[date.getDay()] : null
}

export function dateError(key, now) {
  if (!parseDateKey(key)) return 'Choose a date.'
  const today = toDateKey(now)
  if (key < today) return 'Choose today or a later date.'
  if (key > addDays(today, DAYS_AHEAD)) return `We take bookings up to ${DAYS_AHEAD} days ahead.`
  if (!hoursFor(key)) return 'We are closed on Mondays. Choose another day.'
  return null
}

export function firstOpenDate(now) {
  let key = toDateKey(now)
  while (!slotsFor({ date: key, party: 1, area: 'dining', bookings: [], now }).some((s) => s.available)) {
    key = addDays(key, 1)
  }
  return key
}

/** The smallest free table that fits, or null. */
export function findTable({ date, time, party, area, bookings }) {
  const taken = new Set(
    bookings
      .filter((b) => b.date === date && Math.abs(b.time - time) < SEATING_MINUTES)
      .map((b) => b.tableId),
  )
  return (
    TABLES.filter((t) => t.area === area && t.seats >= party && !taken.has(t.id)).sort(
      (a, b) => a.seats - b.seats,
    )[0] ?? null
  )
}

/** Every sitting on a date, each marked available or not. */
export function slotsFor({ date, party, area, bookings, now }) {
  if (dateError(date, now)) return []
  const { open, close } = hoursFor(date)
  const earliest =
    date === toDateKey(now) ? now.getHours() * 60 + now.getMinutes() + NOTICE_MINUTES : 0
  const slots = []
  for (let time = open; time <= close - SEATING_MINUTES; time += SLOT_STEP) {
    slots.push({
      time,
      available: time >= earliest && findTable({ date, time, party, area, bookings }) !== null,
    })
  }
  return slots
}

export function validate(form, now) {
  const errors = {}
  const badDate = dateError(form.date, now)
  if (badDate) errors.date = badDate
  if (!Number.isInteger(form.party) || form.party < 1 || form.party > MAX_PARTY)
    errors.party = `Choose between 1 and ${MAX_PARTY} guests.`
  if (form.time === null) errors.time = 'Choose a time.'
  if (form.name.trim().length < 2) errors.name = 'Enter the name for the booking.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = 'Enter an email address, like name@example.com.'
  const digits = form.phone.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 15 || /[^\d\s()+.-]/.test(form.phone))
    errors.phone = 'Enter a phone number with area code.'
  return errors
}

/**
 * Add a booking, or replace the one with form.id.
 * Returns { bookings, booking } or { errors }.
 */
export function placeBooking(bookings, form, now) {
  const errors = validate(form, now)
  if (Object.keys(errors).length) return { errors }

  const others = bookings.filter((b) => b.id !== form.id)
  const query = { date: form.date, party: form.party, area: form.area, bookings: others, now }
  if (!slotsFor(query).some((s) => s.time === form.time && s.available))
    return { errors: { time: 'That time is no longer available. Choose another.' } }

  const booking = {
    id: form.id ?? newId(others),
    date: form.date,
    time: form.time,
    party: form.party,
    area: form.area,
    tableId: findTable({ ...query, time: form.time }).id,
    occasion: form.occasion,
    name: form.name.trim(),
    email: form.email.trim(),
    phone: form.phone.trim(),
    notes: form.notes.trim(),
  }
  return { bookings: [...others, booking], booking }
}

function newId(bookings) {
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let id
  do {
    id = 'LL-' + Array.from({ length: 5 }, () => letters[Math.floor(Math.random() * letters.length)]).join('')
  } while (bookings.some((b) => b.id === id))
  return id
}

export function isUpcoming(booking, now) {
  const today = toDateKey(now)
  return (
    booking.date > today ||
    (booking.date === today && booking.time > now.getHours() * 60 + now.getMinutes())
  )
}
