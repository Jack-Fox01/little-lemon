import { MENU, price } from '../lib/menu.js'

export default function Menu() {
  return (
    <div className="wrap page">
      <h1>Menu</h1>
      <p className="lead">Tell us about allergies when you book and we’ll plan around them.</p>
      {MENU.map((section) => (
        <section className="menu-section" key={section.title}>
          <h2>{section.title}</h2>
          <ul>
            {section.items.map((item) => (
              <li key={item.name}>
                <h3>{item.name} <span>{price(item.price)}</span></h3>
                <p>{item.text}</p>
                {item.tags.length > 0 && <p className="tags">{item.tags.join(', ')}</p>}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <a className="button" href="#/book">Book a table</a>
    </div>
  )
}
