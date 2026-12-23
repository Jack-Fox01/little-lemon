import { useId } from 'react'

/** Label, control and error message, wired together for screen readers. */
export default function Field({ label, optional, error, children }) {
  const id = useId()
  return (
    <div className="field">
      <label htmlFor={id}>{label}{optional && <span> (optional)</span>}</label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': error ? `${id}-error` : undefined })}
      {error && <p className="error" id={`${id}-error`}>{error}</p>}
    </div>
  )
}
