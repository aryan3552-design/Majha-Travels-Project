import { useState } from "react";
import { useLocation } from "react-router-dom";
import { searchHotels } from "../api/travel.js";
import BookingForm from "../components/BookingForm.jsx";
import "../components/SearchForm.css";
import "./Hotels.css";

const cities = ["Amritsar", "Manali", "Shimla", "Delhi", "Jaipur", "Goa"];
const today = new Date().toLocaleDateString("en-CA");

function Hotels() {
  // Read any search details sent from the homepage.
  const location = useLocation();
  const incoming = location.state || {};

  const [destination, setDestination] = useState(incoming.city || "Amritsar");
  const [checkIn, setCheckIn] = useState(incoming.checkIn || "");
  const [checkOut, setCheckOut] = useState(incoming.checkOut || "");
  const [guests, setGuests] = useState(incoming.guests || 2);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // null = no search yet. An array = search results.
  const [results, setResults] = useState(null);
  // openHotelId: which hotel's details are open. null means none.
  const [openHotelId, setOpenHotelId] = useState(null);
  // bookingHotel: the hotel being booked. null means no popup.
  const [bookingHotel, setBookingHotel] = useState(null);

  // Runs when the user clicks "Search Hotels"
  async function handleSearch(event) {
    event.preventDefault();

    if (!destination || !checkIn || !checkOut) {
      setError("Please choose a destination and both dates.");
      return;
    }
    if (checkOut <= checkIn) {
      setError("Check-out date must be after the check-in date.");
      return;
    }

    setError("");
    setOpenHotelId(null);
    setBookingHotel(null);

    // Results come from the API layer.
    setResults(null);
    setLoading(true);
    try {
      setResults(await searchHotels(destination));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <div className="page-header">
        <h1>Search Hotels</h1>
        <p>Sample hotels for demonstration. Prices are not real room rates.</p>
      </div>

      <section className="section">
        <div className="container">
          <div className="card search-card">
            <form className="search-form" onSubmit={handleSearch}>
              <div className="form-group">
                <label htmlFor="h-city">Destination</label>
                <select id="h-city" value={destination} onChange={(e) => setDestination(e.target.value)}>
                  {cities.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="h-checkin">Check-in Date</label>
                <input
                  id="h-checkin"
                  type="date"
                  min={today}
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="h-checkout">Check-out Date</label>
                <input
                  id="h-checkout"
                  type="date"
                  min={checkIn || today}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="h-guests">Number of Guests</label>
                <input
                  id="h-guests"
                  type="number"
                  min="1"
                  max="10"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                />
              </div>

              {error && <p className="error-text search-error">{error}</p>}

              <button type="submit" className="btn search-btn" disabled={loading}>
                {loading ? "Searching..." : "Search Hotels"}
              </button>
            </form>
          </div>

          {results && (
            <div>
              <h2 className="results-title">
                {results.length > 0
                  ? `${results.length} sample hotel(s) in ${destination}`
                  : `No sample hotels found in ${destination}`}
              </h2>

              {results.length === 0 && (
                <p className="note">Try Amritsar, Manali, Shimla, Delhi, Jaipur or Goa.</p>
              )}

              <div className="grid-3">
                {results.map((hotel) => (
                  <div key={hotel.id} className="card hotel-card">
                    <img src={hotel.image} alt={hotel.name} className="hotel-image" />

                    <div className="hotel-body">
                      <h3>{hotel.name}</h3>
                      <p className="muted">{hotel.city}</p>

                      {/* Show one star symbol for each star in the rating */}
                      <p className="stars">{"★".repeat(hotel.stars)}</p>

                      <p>{hotel.description}</p>
                      <p className="muted">Amenities: {hotel.amenities.join(", ")}</p>

                      <p className="price">
                        ₹{hotel.pricePerNight.toLocaleString("en-IN")} <span className="muted">per night (sample)</span>
                      </p>

                      <div className="hotel-actions">
                        {/* Toggle: clicking again closes the details */}
                        <button
                          className="btn btn-outline btn-small"
                          onClick={() => setOpenHotelId(openHotelId === hotel.id ? null : hotel.id)}
                        >
                          View Details
                        </button>
                        <button className="btn btn-small" onClick={() => {
                            // Dates may have been changed after searching
                            if (!checkIn || !checkOut || checkOut <= checkIn) {
                              setError("Please choose valid check-in and check-out dates.");
                              return;
                            }
                            setError("");
                            setBookingHotel(hotel);
                          }}>
                          Book Now
                        </button>
                      </div>

                      {openHotelId === hotel.id && (
                        <div className="hotel-details">
                          <p><strong>Rating:</strong> {hotel.stars} out of 5 stars</p>
                          <p><strong>Location:</strong> {hotel.city}</p>
                          <p><strong>Stay dates:</strong> {checkIn} to {checkOut}</p>
                          <p><strong>Full amenities:</strong> {hotel.amenities.join(" • ")}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {bookingHotel && (
        <BookingForm
          category="Hotel"
          serviceName={`${bookingHotel.name}, ${bookingHotel.city} (${checkIn} to ${checkOut})`}
          unitPrice={bookingHotel.pricePerNight}
          defaultDate={checkIn}
          defaultTravelers={guests}
          nights={(new Date(checkOut) - new Date(checkIn)) / 86400000}
          onClose={() => setBookingHotel(null)}
        />
      )}
    </main>
  );
}

export default Hotels;