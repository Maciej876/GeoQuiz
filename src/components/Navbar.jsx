import { NavLink, useLocation } from 'react-router-dom'
import ContinentSelector from './ContinentSelector'

function Navbar() {
  const location = useLocation()

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <NavLink to="/" className="logo">
          GeoQuiz
        </NavLink>

        {location.pathname === '/' && (
          <ContinentSelector />
        )}
      </div>

      <div className="nav-links">
        <NavLink to="/">Start</NavLink>
        <NavLink to="/quiz">Quiz</NavLink>
        <NavLink to="/results">Wyniki</NavLink>
        <NavLink to="/ranking">Ranking</NavLink>
        <NavLink to="/about">O aplikacji</NavLink>
      </div>
    </nav>
  )
}

export default Navbar