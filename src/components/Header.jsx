import { LemonSlice } from './Art.jsx'

const LINKS = [
  ['/', 'Home'],
  ['/menu', 'Menu'],
  ['/bookings', 'My bookings'],
]

export default function Header({ path }) {
  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="logo" href="#/">
          <LemonSlice className="logo-mark" />
          Little Lemon
        </a>
        <nav aria-label="Main">
          {LINKS.map(([to, label]) => (
            <a key={to} href={`#${to}`} aria-current={path === to ? 'page' : undefined}>{label}</a>
          ))}
        </nav>
        <a className="button small" href="#/book" aria-current={path === '/book' ? 'page' : undefined}>
          Book a table
        </a>
      </div>
    </header>
  )
}
