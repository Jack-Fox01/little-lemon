import { describe, expect, it } from 'vitest'
import { addDays, dateError, findTable, firstOpenDate, placeBooking, slotsFor, TABLES } from './booking.js'

const now = new Date(2027, 0, 5, 10, 0) // Tuesday, 10:00
const FRIDAY = '2027-01-08'
const form = (over) => ({
  date: FRIDAY, time: 1140, party: 2, area: 'dining', occasion: '', notes: '',
  name: 'Ana Ruiz', email: 'ana@example.com', phone: '(312) 555-0142', ...over,
})
const book = (list, over) => placeBooking(list, form(over), now)

describe('dates', () => {
  it('rejects past, far, closed and malformed dates', () => {
    expect(dateError('2027-01-04', now)).toMatch(/later/)
    expect(dateError(addDays('2027-01-05', 61), now)).toMatch(/60 days/)
    expect(dateError('2027-01-11', now)).toMatch(/Mondays/)
    expect(dateError('2027-02-31', now)).toBe('Choose a date.')
    expect(dateError(FRIDAY, now)).toBeNull()
  })
  it('skips to the next open day once today is over', () => {
    expect(firstOpenDate(now)).toBe('2027-01-05')
    expect(firstOpenDate(new Date(2027, 0, 10, 22, 0))).toBe('2027-01-12') // Sunday night
  })
})

describe('slots', () => {
  it('leaves a full sitting before closing', () => {
    const slots = slotsFor({ date: FRIDAY, party: 2, area: 'dining', bookings: [], now })
    expect(slots[0].time).toBe(12 * 60)
    expect(slots.at(-1).time).toBe(21 * 60 + 30)
  })
  it('needs an hour of notice today', () => {
    const at = new Date(2027, 0, 5, 16, 45)
    const slots = slotsFor({ date: '2027-01-05', party: 2, area: 'dining', bookings: [], now: at })
    expect(slots.find((s) => s.available).time).toBe(18 * 60)
  })
  it('has no terrace table for more than six', () => {
    const slots = slotsFor({ date: FRIDAY, party: 7, area: 'terrace', bookings: [], now })
    expect(slots.some((s) => s.available)).toBe(false)
  })
})

describe('placing bookings', () => {
  it('uses the smallest table that fits', () => {
    expect(TABLES.find((t) => t.id === book([], { party: 3 }).booking.tableId).seats).toBe(4)
  })
  it('never double-books, then reports the slot as full', () => {
    let list = []
    for (let i = 0; i < 7; i++) list = book(list).bookings
    expect(new Set(list.map((b) => b.tableId)).size).toBe(7)
    expect(book(list).errors.time).toMatch(/no longer available/)
    expect(book(list, { time: 1140 + 60 }).errors).toBeDefined()
    expect(book(list, { time: 1140 + 90 }).booking).toBeDefined()
    expect(book(list, { area: 'terrace' }).booking).toBeDefined()
  })
  it('lets a booking move without blocking itself', () => {
    const first = book([], { party: 8 })
    const moved = book(first.bookings, { party: 8, time: 1170, id: first.booking.id })
    expect(moved.bookings).toHaveLength(1)
    expect(moved.booking).toMatchObject({ id: first.booking.id, time: 1170 })
    expect(findTable({ date: FRIDAY, time: 1170, party: 8, area: 'dining', bookings: moved.bookings })).toBeNull()
  })
  it('reports every invalid field', () => {
    const { errors } = book([], { time: null, name: ' ', email: 'ana@', phone: '555', party: 9 })
    expect(Object.keys(errors).sort()).toEqual(['email', 'name', 'party', 'phone', 'time'])
  })
})
