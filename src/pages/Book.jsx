import { useEffect, useRef, useState } from 'react'
import BookingDetails from '../components/BookingDetails.jsx'
import BookingForm from '../components/BookingForm.jsx'
import { LemonSlice } from '../components/Art.jsx'
import { isUpcoming } from '../lib/booking.js'
import { useBookings } from '../lib/store.js'

function Confirmation({ booking, changed }) {
  const heading = useRef(null)
  useEffect(() => {
    window.scrollTo(0, 0)
    heading.current.focus({ preventScroll: true })
  }, [])
  return (
    <div className="wrap page confirmation">
      <LemonSlice className="confirmation-lemon" />
      <h1 ref={heading} tabIndex={-1}>{changed ? 'Booking changed' : 'Table booked'}</h1>
      <p className="lead">Your reference is <strong>{booking.id}</strong>.</p>
      <BookingDetails booking={booking} />
      <a className="button" href="#/bookings">See my bookings</a>
    </div>
  )
}

export default function Book({ bookingId }) {
  const existing = useBookings().find((b) => b.id === bookingId)
  const [saved, setSaved] = useState(null)

  if (saved) return <Confirmation booking={saved} changed={Boolean(bookingId)} />

  if (bookingId && !(existing && isUpcoming(existing, new Date()))) {
    return (
      <div className="wrap page">
        <h1>This booking can’t be changed</h1>
        <p className="lead">It was canceled, has already passed, or was made in another browser.</p>
        <a className="button" href="#/book">Book a table</a>
      </div>
    )
  }

  return (
    <div className="wrap page">
      <h1>{existing ? 'Change your booking' : 'Book a table'}</h1>
      <p className="lead">{existing ? `Reference ${existing.id}` : 'Up to 60 days ahead, for as many as eight guests.'}</p>
      <BookingForm existing={existing} onSaved={setSaved} />
    </div>
  )
}
