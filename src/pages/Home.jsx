import { DISH_ART, LemonSlice } from '../components/Art.jsx'
import Hours from '../components/Hours.jsx'
import { MENU, price } from '../lib/menu.js'

const FEATURED = MENU.flatMap((section) => section.items).filter((item) => DISH_ART[item.name])

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-row">
          <div className="hero-copy">
            <h1>Little Lemon</h1>
            <p className="hero-place">Chicago</p>
            <p>A family-run Mediterranean restaurant. Traditional recipes, cooked with a modern hand and plenty of lemon.</p>
            <a className="button" href="#/book">Book a table</a>
          </div>
          <LemonSlice className="hero-lemon" />
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>House favorites</h2>
          <a href="#/menu">See the full menu</a>
        </div>
        <ul className="dishes">
          {FEATURED.map((item) => {
            const Art = DISH_ART[item.name]
            return (
              <li key={item.name}>
                <div className="dish-art"><Art /></div>
                <h3>{item.name} <span>{price(item.price)}</span></h3>
                <p>{item.text}</p>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="visit">
        <div className="wrap visit-row">
          <div>
            <h2>Two rooms, one kitchen</h2>
            <p>Sit in the dining room, close to the open kitchen, or out on the terrace. The dining room seats groups of up to eight and the terrace up to six.</p>
            <p>Each table is yours for 90 minutes.</p>
          </div>
          <div>
            <h2>When we’re open</h2>
            <Hours />
          </div>
        </div>
      </section>
    </>
  )
}
