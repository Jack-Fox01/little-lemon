import { formatTime, HOURS } from '../lib/booking.js'

const ROWS = [
  ['Monday', 1],
  ['Tuesday to Thursday', 2],
  ['Friday and Saturday', 5],
  ['Sunday', 0],
]

export default function Hours() {
  return (
    <dl className="hours">
      {ROWS.map(([label, day]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{HOURS[day] ? `${formatTime(HOURS[day].open)} to ${formatTime(HOURS[day].close)}` : 'Closed'}</dd>
        </div>
      ))}
    </dl>
  )
}
