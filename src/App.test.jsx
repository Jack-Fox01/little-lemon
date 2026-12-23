import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import App from './App.jsx'

beforeEach(() => {
  localStorage.clear()
  window.scrollTo = vi.fn()
  window.location.hash = '#/book'
})
afterEach(cleanup)

const firstFreeTime = () =>
  within(screen.getByRole('group', { name: 'Time' })).getAllByRole('radio').find((r) => !r.disabled)

it('books, changes and cancels a table', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(firstFreeTime())
  await user.type(screen.getByLabelText('Name'), 'Ana Ruiz')
  await user.type(screen.getByLabelText('Phone'), '312 555 0142')
  await user.type(screen.getByLabelText('Email'), 'ana@example.com')
  await user.click(screen.getByRole('button', { name: 'Book table' }))
  await screen.findByRole('heading', { name: 'Table booked' })

  await user.click(screen.getByRole('link', { name: 'See my bookings' }))
  await user.click(await screen.findByRole('link', { name: 'Change' }))
  await user.selectOptions(await screen.findByLabelText('Guests'), '4')
  await user.click(screen.getByRole('button', { name: 'Save changes' }))
  await screen.findByRole('heading', { name: 'Booking changed' })
  expect(screen.getByText('4 guests')).toBeTruthy()
  expect(JSON.parse(localStorage.getItem('little-lemon:bookings'))).toHaveLength(1)

  await user.click(screen.getByRole('link', { name: 'See my bookings' }))
  await user.click(await screen.findByRole('button', { name: 'Cancel booking' }))
  await user.click(screen.getByRole('button', { name: 'Cancel booking' }))
  await screen.findByText('You have no upcoming bookings.')
})

it('explains what is missing and saves nothing', async () => {
  render(<App />)
  await userEvent.click(screen.getByRole('button', { name: 'Book table' }))
  expect(screen.getByText('Choose a time.')).toBeTruthy()
  expect(screen.getByText('Enter the name for the booking.')).toBeTruthy()
  expect(localStorage.getItem('little-lemon:bookings')).toBeNull()
})
