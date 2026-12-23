// Illustrations drawn in SVG, so the site ships without image files.

const around = (n, draw) => Array.from({ length: n }, (_, i) => draw((360 / n) * i, i))

export function LemonSlice({ className }) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="98" fill="#f4ce14" />
      <circle cx="100" cy="100" r="87" fill="#fffbe6" />
      {around(9, (angle) => (
        <g key={angle} transform={`rotate(${angle} 100 100)`}>
          <path d="M100 90 C92 72 78 45 77 32 Q77 24 86 22 Q100 19 114 22 Q123 24 123 32 C122 45 108 72 100 90Z" fill="#f4ce14" />
          <path d="M100 72 C96 60 90 46 90 35" fill="none" stroke="#fbe57a" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  )
}

function Plate({ children }) {
  return (
    <svg viewBox="0 0 240 180" aria-hidden="true">
      <circle cx="120" cy="90" r="80" fill="#fff" />
      <circle cx="120" cy="90" r="61" fill="none" stroke="#dfe3df" strokeWidth="2" />
      {children}
    </svg>
  )
}

function Salad() {
  return (
    <Plate>
      {around(9, (a) => <ellipse key={a} cx="120" cy="57" rx="17" ry="24" fill={a % 80 ? '#7fa650' : '#5f8a3c'} transform={`rotate(${a} 120 90)`} />)}
      <circle cx="120" cy="90" r="30" fill="#94b864" />
      {around(5, (a) => (
        <g key={a} transform={`rotate(${a + 15} 120 90)`}>
          <path d="M104 62a16 16 0 0 0 32 0z" fill="#d9482b" />
          <path d="M109 62a11 11 0 0 0 22 0z" fill="#ee7a5c" />
        </g>
      ))}
      {around(5, (a) => <circle key={a} cx="120" cy="60" r="7" fill="none" stroke="#3b2f45" strokeWidth="6" transform={`rotate(${a + 51} 120 90)`} />)}
      {[[104, 80, 12], [124, 74, -18], [112, 99, 30], [131, 95, 8]].map(([x, y, r]) => (
        <rect key={x} x={x - 8} y={y - 8} width="17" height="17" rx="2" fill="#fffdf3" stroke="#e4dfc9" transform={`rotate(${r} ${x} ${y})`} />
      ))}
    </Plate>
  )
}

function Bruschetta() {
  return (
    <Plate>
      {[-42, 0, 42].map((dx, i) => (
        <g key={dx} transform={`translate(${120 + dx} 90) rotate(${12 - i * 4})`}>
          <rect x="-18" y="-46" width="36" height="92" rx="18" fill="#b9763a" />
          <rect x="-14" y="-42" width="28" height="84" rx="14" fill="#f0cf96" />
          {[[-5, -28], [6, -18], [-6, -8], [5, 3], [-5, 14], [6, 25]].map(([x, y]) => (
            <rect key={y} x={x - 6} y={y - 6} width="12" height="12" rx="3" fill={y % 2 ? '#ee7a5c' : '#d9482b'} transform={`rotate(${y * 3} ${x} ${y})`} />
          ))}
          <path d="M-9 -2q9-14 18 0q-9 12-18 0z" fill="#4f7d35" />
        </g>
      ))}
    </Plate>
  )
}

function Cake() {
  return (
    <Plate>
      <path d="M70 98 166 104v30L70 126z" fill="#e2b04a" />
      <path d="M70 109 166 116v6L70 115z" fill="#fff6cf" />
      <path d="M70 98 150 56 166 104z" fill="#fdf0b0" />
      <path d="M70 98 166 104v6L70 104z" fill="#fbe57a" />
      <svg x="118" y="66" width="32" height="32" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="98" fill="#f4ce14" /><circle cx="100" cy="100" r="82" fill="#fffbe6" />
        {around(8, (a) => <path key={a} d="M100 88 80 32q20-12 40 0z" fill="#f4ce14" transform={`rotate(${a} 100 100)`} />)}
      </svg>
      <path d="M112 84q-12-9-20 3q11 8 20-3z" fill="#5f8a3c" />
    </Plate>
  )
}

export const DISH_ART = { 'Greek salad': Salad, Bruschetta, 'Lemon cake': Cake }
