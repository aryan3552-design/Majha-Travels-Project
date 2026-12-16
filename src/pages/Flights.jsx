import { useState } from "react";
import { useLocation } from "react-router-dom";
import { searchFlights } from "../api/travel.js";
import BookingForm from "../components/BookingForm.jsx";
import "../components/SearchForm.css";
import "./Flights.css";

const cities = ["Delhi", "Chandigarh", "Amritsar", "Mumbai", "Bengaluru", "Hyderabad", "Jaipur", "Goa"];

// Today's date in "YYYY-MM-DD" format
const today = new Date().toLocaleDateString("en-CA");

function Flights() {
  // useLocation gives access to the "state" sent by the homepage search form.
  // If the user came straight to this page, state is null, so we use an empty object.
  const location = useLocation();
  const incoming = location.state || {};

  // Each search field is its own piece of state. The starting values come from the homepage if available.
  const [from, setFrom] = useState(incoming.from || "Delhi");
  const [to, setTo] = useState(incoming.to || "Goa");
  const [departDate, setDepartDate] = useState(incoming.departDate || "");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // results is null until a search is done. After that it holds an array (possibly empty).
  const [results, setResults] = useState(null);
  // bookingFlight holds the flight the user wants to book. null means no booking popup.
  const [bookingFlight, setBookingFlight] = useState(null);

  // Swap the From and To cities
  function swapCities() {
    setFrom(to);
    setTo(from);
  }

  // Runs when the user clicks "Search Flights"
  async function handleSearch(event) {
    event.preventDefault();

    if (!from || !to || !departDate) {
      setError("Please fill in From, To and Departure Date.");
      return;
    }
    if (from === to) {
      setError("From and To cities must be different.");
      return;
    }
    // Dates are "YYYY-MM-DD" text, so comparing them with < works correctly.
    if (returnDate && returnDate < departDate) {
      setError("Return date cannot be earlier than the departure date.");
      return;
    }

    setError("");
    setBookingFlight(null);

    // Results come from the API layer.
    setResults(null);
    setLoading(true);
    try {
      setResults(await searchFlights(from, to));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <div className="page-header">
        <h1>Search Flights</h1>
        <p>Sample flights for demonstration only. Real availability and booking are not connected.</p>
      </div>

      <section className="section">
        <div className="container">
          <div className="card search-card">
            <form className="search-form" onSubmit={handleSearch}>
              <div className="form-group">
                <label htmlFor="f-from">From City</label>
                <select id="f-from" value={from} onChange={(e) => setFrom(e.target.value)}>
                  {cities.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div className="swap-cell">
                <button type="button" className="swap-btn" onClick={swapCities} aria-label="Swap cities">
                  ⇄
                </button>
              </div>

              <div className="form-group">
                <label htmlFor="f-to">To City</label>
                <select id="f-to" value={to} onChange={(e) => setTo(e.target.value)}>
                  {cities.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="f-depart">Departure Date</label>
                <input
                  id="f-depart"
                  type="date"
                  min={today}
                  value={departDate}
                  onChange={(e) => setDepartDate(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="f-return">Return Date (optional)</label>
                <input
                  id="f-return"
                  type="date"
                  min={departDate || today}
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="f-pax">Passengers</label>
                <input
                  id="f-pax"
                  type="number"
                  min="1"
                  max="9"
                  value={passengers}
                  onChange={(e) => setPassengers(Number(e.target.value))}
                />
              </div>

              {error && <p className="error-text search-error">{error}</p>}

              <button type="submit" className="btn search-btn" disabled={loading}>
                {loading ? "Searching..." : "Search Flights"}
              </button>
            </form>
          </div>

          {/* Conditional rendering: results appear only after a search */}
          {results && (
            <div>
              <h2 className="results-title">
                {results.length > 0
                  ? `${results.length} sample flight(s) from ${from} to ${to}`
                  : `No sample flights found from ${from} to ${to}`}
              </h2>

              {results.length === 0 && (
                <p className="note">Try Delhi to Goa, or Delhi to Jaipur, to see sample flights.</p>
              )}

              {/* map() creates one card for each flight in the results */}
              {results.map((flight) => (
                <div key={flight.id} className="card flight-card">
                  <div className="flight-airline">
                    <strong>{flight.airline}</strong>
                    <span className="muted">{flight.from} → {flight.to}</span>
                  </div>

                  <div className="flight-time">
                    <span>{flight.departureTime}</span>
                    <span className="muted">{flight.duration}</span>
                    <span>{flight.arrivalTime}</span>
                  </div>

                  <div className="flight-price">
                    <span className="price">₹{flight.price.toLocaleString("en-IN")}</span>
                    <span className="muted">per person (sample)</span>
                    <button className="btn btn-small" onClick={() => setBookingFlight(flight)}>
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* The booking popup appears only when a flight has been chosen */}
      {bookingFlight && (
        <BookingForm
          category="Flight"
          serviceName={`${bookingFlight.airline}: ${bookingFlight.from} to ${bookingFlight.to}, departs ${bookingFlight.departureTime}`}
          unitPrice={bookingFlight.price}
          defaultDate={departDate}
          defaultTravelers={passengers}
          onClose={() => setBookingFlight(null)}
        />
      )}
    </main>
  );
}

export default Flights;