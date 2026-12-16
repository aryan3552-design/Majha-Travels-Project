import { useState } from "react";
import { createBooking } from "../api/bookings.js";
import "./BookingForm.css";

// Props are data passed in by the parent page:
// category: "Flight", "Hotel" or "Holiday Package"
// serviceName: the text describing the chosen flight, hotel or package
// unitPrice: the price for one person (or one night for hotels)
// defaultDate and defaultTravelers: starting values for the form
// nights: only for hotels, number of nights of the stay
// onClose: a function from the parent that closes this popup
function BookingForm({ category, serviceName, unitPrice, defaultDate, defaultTravelers, nights, onClose }) {
  // Controlled inputs: each value is stored in React state.
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [travelDate, setTravelDate] = useState(defaultDate || "");
  const [travelers, setTravelers] = useState(defaultTravelers || 1);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  // confirmation holds the saved booking after success. null means "not submitted yet".
  const [confirmation, setConfirmation] = useState(null);

  // Hotels: price per night x nights (one room). Others: price per person x travelers.
  const totalPrice = unitPrice * (nights || travelers);

  // Runs when the user clicks "Confirm Booking".
  async function handleSubmit(event) {
    event.preventDefault(); // Stop the page from reloading

    // Required field check
    if (!name.trim() || !email.trim() || !phone.trim() || !travelDate) {
      setError("Please fill in all required fields.");
      return;
    }

    // Email format check: something@something.something
    const emailPattern = /^\S+@\S+\.\S+$/;
    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Phone check: exactly 10 digits
    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
      setError("Phone number must be exactly 10 digits.");
      return;
    }

    if (travelers < 1) {
      setError("Number of travelers must be at least 1.");
      return;
    }

    // Build the booking details. The API adds the reference and status.
    const details = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      category: category,
      service: serviceName,
      travelDate: travelDate,
      travelers: travelers,
      totalPrice: totalPrice,
    };

    setError("");
    setSaving(true);
    try {
      setConfirmation(await createBooking(details));
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  // Conditional rendering: after a successful booking, show the confirmation instead of the form.
  if (confirmation) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-box booking-box" onClick={(e) => e.stopPropagation()}>
          <h2>Booking Confirmed (Demo)!</h2>
          <p className="success-text">Your booking reference is {confirmation.reference}</p>
          <p><strong>Service:</strong> {confirmation.service}</p>
          <p><strong>Travelers:</strong> {confirmation.travelers}</p>
          <p><strong>Total Estimated Price:</strong> ₹{confirmation.totalPrice.toLocaleString("en-IN")}</p>
          <p className="note">
            This is a demonstration booking. No payment was taken and no real reservation was made.
          </p>
          <button className="btn" onClick={onClose}>Close</button>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box booking-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <h2>Complete Your Booking</h2>
        <p className="note">Demo booking only. No payment details are collected.</p>

        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="b-name">Full Name *</label>
            <input id="b-name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="form-group">
            <label htmlFor="b-email">Email Address *</label>
            <input id="b-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="form-group">
            <label htmlFor="b-phone">Phone Number * (10 digits)</label>
            <input id="b-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>

          <div className="form-group">
            <label htmlFor="b-service">Selected Travel Option</label>
            {/* readOnly: the user cannot type here, the parent page fills it in */}
            <input id="b-service" value={serviceName} readOnly />
          </div>

          <div className="form-group">
            <label htmlFor="b-date">Travel Date *</label>
            <input
              id="b-date"
              type="date"
              value={travelDate}
              readOnly={Boolean(nights)}
              min={new Date().toLocaleDateString("en-CA")}
              onChange={(e) => setTravelDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="b-travelers">Number of Travelers *</label>
            <input
              id="b-travelers"
              type="number"
              min="1"
              max="20"
              value={travelers}
              onChange={(e) => setTravelers(Number(e.target.value))}
            />
          </div>

          <div className="booking-total">
            <span>Total Estimated Price{nights ? ` (${nights} night${nights > 1 ? "s" : ""})` : ""}</span>
            <span>₹{totalPrice.toLocaleString("en-IN")}</span>
          </div>

          {error && <p className="error-text">{error}</p>}

          <div className="booking-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn" disabled={saving}>
              {saving ? "Booking..." : "Confirm Booking"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BookingForm;