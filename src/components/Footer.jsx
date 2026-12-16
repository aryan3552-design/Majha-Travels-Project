import { Link } from "react-router-dom";
import "./Footer.css";

// Simple arrays for the footer lists
const quickLinks = [
  { label: "Home", path: "/" },
  { label: "Flights", path: "/flights" },
  { label: "Hotels", path: "/hotels" },
  { label: "Holiday Packages", path: "/packages" },
];

const popularDestinations = ["Amritsar", "Manali", "Goa", "Jaipur", "Kashmir", "Dubai"];

const travelCategories = ["Flights", "Hotels", "Holiday Packages", "Student Trips", "Family Tours"];

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3 className="footer-logo">✈ Majha Travels</h3>
          <p className="footer-text">
            Your Journey, Our Passion. A demonstration travel booking website built as a college project.
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul>
            {quickLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Popular Destinations</h4>
          <ul>
            {popularDestinations.map((place) => (
              <li key={place}>
                <Link to="/destinations">{place}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Travel Categories</h4>
          <ul>
            {travelCategories.map((category) => (
              <li key={category}>{category}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul>
            <li>Email: support@majhatravels.example</li>
            <li>Phone: +91 00000 00000</li>
            <li>Address: Placeholder Address, Punjab, India</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Majha Travels. All rights reserved. This is a demo project; no real bookings are made.</p>
      </div>
    </footer>
  );
}

export default Footer;