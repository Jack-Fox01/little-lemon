import { useState } from 'react'
import BookingDetails from '../components/BookingDetails.jsx'
import { isUpcoming } from '../lib/booking.js'
import { cancelBooking, useBookings } from '../lib/store.js'

function BookingCard({ booking, onCancel }) {
  const [asking, setAsking] = useState(false)
  return (
    <li className="card">
      <h2>{booking.id}</h2>
      <BookingDetails booking={booking} />
      {asking ? (
        <div className="actions">
          <p>Cancel this booking?</p>
          <button className="button danger" autoFocus onClick={() => onCancel(booking.id)}>Cancel booking</button>
          <button className="button plain" onClick={() => setAsking(false)}>Keep it</button>
        </div>
      ) : (
        <div className="actions">
          <a className="button plain" href={`#/book/${booking.id}`}>Change</a>
          <button className="button plain" onClick={() => setAsking(true)}>Cancel booking</button>
        </div>
      )}
    </li>
  )
}

export default function MyBookings() {
  const [status, setStatus] = useState('')
  const upcoming = useBookings()
    .filter((b) => isUpcoming(b, new Date()))
    .sort((a, b) => a.date.localeCompare(b.date) || a.time - b.time)

  function cancel(id) {
    setStatus(cancelBooking(id) ? `Booking ${id} canceled.` : 'Your browser blocked the change. The booking is still in place.')
  }

  return (
    <div className="wrap page">
      <h1>My bookings</h1>
      <p className="lead">Upcoming bookings made in this browser.</p>
      <p className="status" role="status">{status}</p>
      {upcoming.length ? (
        <ul className="cards">{upcoming.map((b) => <BookingCard key={b.id} booking={b} onCancel={cancel} />)}</ul>
      ) : (
        <div className="empty">
          <p>You have no upcoming bookings.</p>
          <a className="button" href="#/book">Book a table</a>
        </div>
      )}
    </div>
  )
}
