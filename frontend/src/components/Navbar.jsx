import { useEffect, useState, useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../componentCSS/navbar.css";
import { FiSearch, FiBell, FiUser } from "react-icons/fi";

export default function Navbar({ isHome }) {
  const [scrolled, setScrolled] = useState(false);//track page scrolled
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className={`navbar ${!isHome || scrolled ? "black-bg" : ""}`}>
      <div className="nav-left">
        <Link to="/home">
          <img
            src="/images/logoN.png"
            alt="Netflix"
            className="logo"
          />
        </Link>

        <ul className="nav-links">
          <li><NavLink to="/home">Home</NavLink></li>
          <li><NavLink to="/shows">Shows</NavLink></li>
          <li><NavLink to="/movies">Movies</NavLink></li>
          <li><NavLink to="/new">New & Popular</NavLink></li>
          <li><NavLink to="/watchlist">My List</NavLink></li>
          <li><NavLink to="/languages">Browse by Languages</NavLink></li>
        </ul>
      </div>

      <div className="nav-right">
        <div className="nav-right">
  <FiSearch size={20} className="nav-icon" />
  <FiBell size={20} className="nav-icon" />
  <FiUser size={20} className="nav-icon" />
</div>

        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
}
