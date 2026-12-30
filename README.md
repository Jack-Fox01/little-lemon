# Little Lemon

A restaurant website with table booking, built with React.

**Live site:** https://jack-fox01.github.io/little-lemon/

Every push to `main` runs the tests and republishes the site.

## Run it

```bash
npm install
npm run dev
```

`npm test` runs the tests and `npm run build` writes the production site to `dist/`.

## What it does

- Home and menu pages
- Table booking by date, party size, seating area and time
- Changing and canceling bookings under My bookings

React and React DOM are the only runtime dependencies. Vite builds the site and Vitest tests it.

## How booking works

The rules are in `src/lib/booking.js`: opening hours, tables, the 90-minute sitting, one hour of notice and the 60-day limit. Each booking gets the smallest free table that fits the party, and a table is never booked twice for overlapping times.

**Bookings are saved in the visitor's own browser (`localStorage`).** The restaurant does not receive them, other visitors do not see them, and no emails are sent. To take real bookings, connect `src/lib/store.js` to a server and check availability there.

The menu, prices, opening hours and table plan are sample content.
