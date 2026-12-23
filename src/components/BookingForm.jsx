import { useRef, useState } from 'react'
import Field from './Field.jsx'
import {
  addDays, AREAS, areaLabel, dateError, DAYS_AHEAD, firstOpenDate, formatDate, formatTime,
  guests, MAX_PARTY, OCCASIONS, slotsFor, toDateKey,
} from '../lib/booking.js'
import { saveBooking, useBookings } from '../lib/store.js'

const blank = (now) => ({
  date: firstOpenDate(now), time: null, party: 2, area: 'dining',
  occasion: '', name: '', email: '', phone: '', notes: '',
})

export default function BookingForm({ existing, onSaved }) {
  const now = new Date()
  const today = toDateKey(now)
  const bookings = useBookings()
  const formRef = useRef(null)
  const [form, setForm] = useState(() => existing ?? blank(now))
  const [errors, setErrors] = useState({})

  const slots = slotsFor({
    ...form, now, bookings: bookings.filter((b) => b.id !== existing?.id),
  })
  // A chosen time only counts while it is still free for this date, party and area.
  const time = slots.some((s) => s.available && s.time === form.time) ? form.time : null
  const badDate = dateError(form.date, now)

  function set(name, value) {
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((e) => ({ ...e, [name]: undefined, form: undefined }))
  }
  const bind = (name) => ({ value: form[name], onChange: (e) => set(name, e.target.value) })

  function submit(event) {
    event.preventDefault()
    const result = saveBooking({ ...form, time })
    if (!result.errors) return onSaved(result.booking)
    setErrors(result.errors)
    // Wait for the errors to render, then take the visitor to the first one.
    requestAnimationFrame(() =>
      formRef.current?.querySelector('[aria-invalid="true"], [data-invalid="true"] input:enabled')?.focus(),
    )
  }

  return (
    <form className="booking" ref={formRef} onSubmit={submit} noValidate>
      <div className="booking-main">
        <section>
          <h2>Your table</h2>
          <div className="grid">
            <Field label="Date" error={errors.date ?? badDate}>
              {(a) => <input type="date" min={today} max={addDays(today, DAYS_AHEAD)} required {...a} {...bind('date')} />}
            </Field>
            <Field label="Guests" error={errors.party}>
              {(a) => (
                <select {...a} value={form.party} onChange={(e) => set('party', Number(e.target.value))}>
                  {Array.from({ length: MAX_PARTY }, (_, i) => <option key={i} value={i + 1}>{guests(i + 1)}</option>)}
                </select>
              )}
            </Field>
          </div>

          <fieldset>
            <legend>Seating</legend>
            <div className="choices">
              {AREAS.map((area) => (
                <label className="choice" key={area.id}>
                  <input type="radio" name="area" checked={form.area === area.id} onChange={() => set('area', area.id)} />
                  <span>{area.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset data-invalid={Boolean(errors.time)} aria-describedby={errors.time ? 'time-error' : undefined}>
            <legend>Time</legend>
            {badDate ? (
              <p className="hint">Choose an open date to see times.</p>
            ) : slots.some((s) => s.available) ? (
              <div className="choices times">
                {slots.map((slot) => (
                  <label className="choice" key={slot.time}>
                    <input type="radio" name="time" disabled={!slot.available} checked={time === slot.time} onChange={() => set('time', slot.time)} />
                    <span>{formatTime(slot.time)}</span>
                  </label>
                ))}
              </div>
            ) : (
              <p className="hint">
                No {areaLabel(form.area).toLowerCase()} tables for {guests(form.party)} on this date. Try the other seating area or another day.
              </p>
            )}
            {errors.time && <p className="error" id="time-error">{errors.time}</p>}
          </fieldset>
        </section>

        <section>
          <h2>Your details</h2>
          <div className="grid">
            <Field label="Name" error={errors.name}>{(a) => <input autoComplete="name" required {...a} {...bind('name')} />}</Field>
            <Field label="Phone" error={errors.phone}>{(a) => <input type="tel" autoComplete="tel" required {...a} {...bind('phone')} />}</Field>
            <Field label="Email" error={errors.email}>{(a) => <input type="email" autoComplete="email" required {...a} {...bind('email')} />}</Field>
            <Field label="Occasion" optional>
              {(a) => (
                <select {...a} {...bind('occasion')}>
                  <option value="">None</option>
                  {OCCASIONS.map((o) => <option key={o}>{o}</option>)}
                </select>
              )}
            </Field>
          </div>
          <Field label="Allergies or requests" optional>
            {(a) => <textarea rows="3" maxLength="300" {...a} {...bind('notes')} />}
          </Field>
        </section>
      </div>

      <aside className="summary" aria-label="Booking summary">
        <p className="summary-time">{time === null ? 'Choose a time' : formatTime(time)}</p>
        <p>{badDate ? 'Choose a date' : formatDate(form.date)}</p>
        <p>{guests(form.party)}, {areaLabel(form.area).toLowerCase()}</p>
        <button className="button" type="submit">{existing ? 'Save changes' : 'Book table'}</button>
        {errors.form && <p className="error" role="alert">{errors.form}</p>}
      </aside>
    </form>
  )
}
