import Hours from './Hours.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <div>
          <p className="footer-name">Little Lemon</p>
          <p>Mediterranean cooking in Chicago, Illinois.</p>
        </div>
        <div>
          <h2>Opening hours</h2>
          <Hours />
        </div>
        <nav aria-label="Footer">
          <a href="#/menu">Menu</a>
          <a href="#/book">Book a table</a>
          <a href="#/bookings">My bookings</a>
        </nav>
      </div>
    </footer>
  )
}
