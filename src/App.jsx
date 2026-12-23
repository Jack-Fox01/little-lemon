import { useEffect, useRef } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Menu from './pages/Menu.jsx'
import Book from './pages/Book.jsx'
import MyBookings from './pages/MyBookings.jsx'
import NotFound from './pages/NotFound.jsx'
import { usePath } from './lib/router.js'

function match(path) {
  if (path === '/') return { title: 'Mediterranean restaurant in Chicago', page: <Home /> }
  if (path === '/menu') return { title: 'Menu', page: <Menu /> }
  if (path === '/book') return { title: 'Book a table', page: <Book key="new" /> }
  if (path === '/bookings') return { title: 'My bookings', page: <MyBookings /> }
  const edit = /^\/book\/([\w-]+)$/.exec(path)
  if (edit) return { title: 'Change booking', page: <Book key={edit[1]} bookingId={edit[1]} /> }
  return { title: 'Page not found', page: <NotFound /> }
}

export default function App() {
  const path = usePath()
  const { title, page } = match(path)
  const main = useRef(null)
  const previous = useRef(path)

  useEffect(() => {
    document.title = `${title} | Little Lemon`
    if (previous.current === path) return
    previous.current = path
    window.scrollTo(0, 0)
    main.current.focus({ preventScroll: true })
  }, [path, title])

  return (
    <>
      <button className="skip" onClick={() => main.current.focus()}>Skip to content</button>
      <Header path={path} />
      <main ref={main} tabIndex={-1}>{page}</main>
      <Footer />
    </>
  )
}
