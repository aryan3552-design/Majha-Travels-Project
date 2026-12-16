import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import LoginModal from "./LoginModal.jsx";
import "./Navbar.css";

// Navigation links stored in an array. We loop over this with map() below.
const navItems = [
  { label: "Home", path: "/" },
  { label: "Flights", path: "/flights" },
  { label: "Hotels", path: "/hotels" },
  { label: "Holiday Packages", path: "/packages" },
  { label: "Destinations", path: "/destinations" },
  { label: "My Bookings", path: "/my-bookings" },
];

function Navbar() {
  // isMenuOpen: is the mobile menu open? (true or false)
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // showLogin: should the login modal be visible?
  const [showLogin, setShowLogin] = useState(false);

  // Close the mobile menu after a link is clicked.
  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          {/* Clicking the logo goes to the homepage */}
          <Link to="/" className="logo" onClick={closeMenu}>
            <span className="logo-icon">✈</span> Majha Travels
          </Link>

          {/* Adds the "open" class on mobile to show the menu */}
          <nav className={isMenuOpen ? "nav-links open" : "nav-links"}>
            {navItems.map((item) => (
              // NavLink automatically adds the "active" class to the current page's link.
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className="nav-link"
                onClick={closeMenu}
              >
                {item.label}
              </NavLink>
            ))}

            <button
              className="btn btn-small login-btn"
              onClick={() => {
                setShowLogin(true);
                closeMenu();
              }}
            >
              Login
            </button>
          </nav>

          {/* Hamburger button, visible only on mobile */}
          <button
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </header>

      {/* Conditional rendering: the modal appears only when showLogin is true */}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </>
  );
}

export default Navbar;