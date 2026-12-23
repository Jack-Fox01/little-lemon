import { areaLabel, formatDate, formatTime, guests } from '../lib/booking.js'

export default function BookingDetails({ booking }) {
  const rows = [
    ['Date', formatDate(booking.date)],
    ['Time', formatTime(booking.time)],
    ['Party', guests(booking.party)],
    ['Seating', areaLabel(booking.area)],
    ['Name', booking.name],
    ['Occasion', booking.occasion],
    ['Requests', booking.notes],
  ].filter(([, value]) => value)
  return (
    <dl className="details">
      {rows.map(([label, value]) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  )
}
