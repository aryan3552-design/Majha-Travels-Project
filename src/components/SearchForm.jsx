import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SearchForm.css";

// Sample city lists for the dropdown menus.
const flightCities = ["Delhi", "Chandigarh", "Amritsar", "Mumbai", "Bengaluru", "Hyderabad", "Jaipur", "Goa"];
const hotelCities = ["Amritsar", "Manali", "Shimla", "Delhi", "Jaipur", "Goa"];
const packageDestinations = ["Amritsar", "Manali", "Shimla", "Goa", "Kashmir", "Jaipur"];

// Today's date in "YYYY-MM-DD" format. Used so users cannot pick past dates.
const today = new Date().toLocaleDateString("en-CA");

// "type" is the active tab from Hero: "Flights", "Hotels" or "Holiday Packages".
function SearchForm({ type }) {
  // useNavigate lets this code move the user to another page.
  const navigate = useNavigate();

  // Each input has its own state (controlled inputs).
  const [from, setFrom] = useState("Delhi");
  const [to, setTo] = useState("Goa");
  const [departDate, setDepartDate] = useState("");

  const [hotelCity, setHotelCity] = useState("Amritsar");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  const [packageDestination, setPackageDestination] = useState("Amritsar");
  const [packageDate, setPackageDate] = useState("");

  const [error, setError] = useState("");

  // Runs when the form is submitted.
  function handleSubmit(event) {
    event.preventDefault(); // Stop the page from reloading

    if (type === "Flights") {
      if (!departDate) {
        setError("Please choose a departure date.");
        return;
      }
      if (from === to) {
        setError("From and To cities must be different.");
        return;
      }
      setError("");
      // Move to the Flights page and send the search details with the move.
      navigate("/flights", { state: { from, to, departDate } });
    }

    if (type === "Hotels") {
      if (!checkIn || !checkOut) {
        setError("Please choose both check-in and check-out dates.");
        return;
      }
      if (checkOut <= checkIn) {
        setError("Check-out date must be after the check-in date.");
        return;
      }
      setError("");
      navigate("/hotels", { state: { city: hotelCity, checkIn, checkOut, guests } });
    }

    if (type === "Holiday Packages") {
      if (!packageDate) {
        setError("Please choose a travel date.");
        return;
      }
      setError("");
      navigate("/packages", { state: { destination: packageDestination, travelDate: packageDate } });
    }
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      {/* Conditional rendering: only the fields for the active tab appear */}
      {type === "Flights" && (
        <>
          <div className="form-group">
            <label htmlFor="home-from">From</label>
            <select id="home-from" value={from} onChange={(e) => setFrom(e.target.value)}>
              {flightCities.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="home-to">To</label>
            <select id="home-to" value={to} onChange={(e) => setTo(e.target.value)}>
              {flightCities.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="home-depart">Departure Date</label>
            <input
              id="home-depart"
              type="date"
              min={today}
              value={departDate}
              onChange={(e) => setDepartDate(e.target.value)}
            />
          </div>
        </>
      )}

      {type === "Hotels" && (
        <>
          <div className="form-group">
            <label htmlFor="home-city">Destination</label>
            <select id="home-city" value={hotelCity} onChange={(e) => setHotelCity(e.target.value)}>
              {hotelCities.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="home-checkin">Check-in</label>
            <input
              id="home-checkin"
              type="date"
              min={today}
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="home-checkout">Check-out</label>
            <input
              id="home-checkout"
              type="date"
              min={today}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="home-guests">Guests</label>
            <input
              id="home-guests"
              type="number"
              min="1"
              max="10"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
            />
          </div>
        </>
      )}

      {type === "Holiday Packages" && (
        <>
          <div className="form-group">
            <label htmlFor="home-pkg-dest">Destination</label>
            <select
              id="home-pkg-dest"
              value={packageDestination}
              onChange={(e) => setPackageDestination(e.target.value)}
            >
              {packageDestinations.map((place) => (
                <option key={place} value={place}>{place}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="home-pkg-date">Travel Date</label>
            <input
              id="home-pkg-date"
              type="date"
              min={today}
              value={packageDate}
              onChange={(e) => setPackageDate(e.target.value)}
            />
          </div>
        </>
      )}

      {error && <p className="error-text search-error">{error}</p>}

      <button type="submit" className="btn search-btn">
        {type === "Flights" && "Search Flights"}
        {type === "Hotels" && "Search Hotels"}
        {type === "Holiday Packages" && "Browse Packages"}
      </button>
    </form>
  );
}

export default SearchForm;