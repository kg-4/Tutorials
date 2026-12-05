import { NavLink, Link } from "react-router-dom";
import { FaMoon, FaSun } from "react-icons/fa";

export default function Navbar({ theme, toggleTheme }) {
  const cls = ({ isActive }) => "nav-link" + (isActive ? " active fw-bold" : "");
  return (
    <nav className="navbar navbar-expand border-bottom mb-4">
      <div className="container">
        <Link
        className="navbar-brand fw-bold d-flex align-items-center gap-2"
        to="/"
        style={{ color: "var(--accent)" }}>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaUiTZcUx4EQpT4hzRa-E6UFw1IGc-zXDi-Z8J8v-eCg&s=10" alt="MovieBox logo" height="30" />
        MovieBox
      </Link>
        <ul className="navbar-nav me-auto">
          <li className="nav-item"><NavLink end className={cls} to="/">Movies</NavLink></li>
          <li className="nav-item"><NavLink className={cls} to="/favorites">Favorites</NavLink></li>
          <li className="nav-item"><NavLink className={cls} to="/watchlist">Watchlist</NavLink></li>
        </ul>
        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={toggleTheme}
          aria-label="Toggle dark and light mode" >
          {theme === "dark" ? <FaSun /> : <FaMoon />}
        </button>
      </div>
    </nav>
  );
}
