import { useState } from "react";
import { getBookings, deleteBooking } from "../api/bookings.js";
import { useFetch } from "../hooks/useFetch.js";
import Status from "../components/Status.jsx";
import "./MyBookings.css";

function MyBookings() {
  const { data, setData, error, loading, retry } = useFetch(getBookings);
  const bookings = data || [];
  const [removing, setRemoving] = useState("");
  const [removeError, setRemoveError] = useState("");

  // Removes one booking, then updates the list on screen.
  async function removeBooking(reference) {
    setRemoving(reference);
    setRemoveError("");
    try {
      await deleteBooking(reference);
      setData((list) => list.filter((booking) => booking.reference !== reference));
    } catch (err) {
      setRemoveError(err.message);
    } finally {
      setRemoving("");
    }
  }

  return (
    <main>
      <div className="page-header">
        <h1>My Bookings</h1>
        <p>Your demo bookings.</p>
      </div>

      <section className="section">
        <div className="container">
          {/* Conditional rendering: show a message if there are no bookings, otherwise show the list */}
          <Status loading={loading} error={error} onRetry={retry} />
          {removeError && <p className="error-text">{removeError}</p>}

          {!data ? null : bookings.length === 0 ? (
            <div className="card empty-box">
              <p>You haven't made any bookings yet. Start exploring your next adventure!</p>
            </div>
          ) : (
            <div className="bookings-list">
              {/* map() creates one card for each saved booking */}
              {bookings.map((booking) => (
                <div key={booking.reference} className="card booking-card">
                  <div className="booking-header">
                    <h3>Booking Reference: {booking.reference}</h3>
                    <span className="status-badge">{booking.status}</span>
                  </div>

                  <div className="booking-details">
                    <p><strong>Traveler Name:</strong> {booking.name}</p>
                    <p><strong>Travel Category:</strong> {booking.category}</p>
                    <p><strong>Selected Service:</strong> {booking.service}</p>
                    <p><strong>Travel Date:</strong> {booking.travelDate}</p>
                    <p><strong>Number of Travelers:</strong> {booking.travelers}</p>
                    <p>
                      <strong>Estimated Price:</strong>{" "}
                      <span className="price">₹{booking.totalPrice.toLocaleString("en-IN")}</span>
                    </p>
                  </div>

                  <button
                    className="btn btn-outline btn-small"
                    onClick={() => removeBooking(booking.reference)}
                    disabled={removing !== ""}
                  >
                    {removing === booking.reference ? "Removing..." : "Remove Demo Booking"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default MyBookings;