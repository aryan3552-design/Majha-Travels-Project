import { useState } from "react";
import "./LoginModal.css";

function LoginModal({ onClose }) {
  // Controlled inputs: React state holds the value of each input.
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Runs when the form is submitted (onSubmit).
  function handleSubmit(event) {
    event.preventDefault(); // Stops the page from reloading.
    setMessage("");

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    // Basic email format check: something@something.something
    const emailPattern = /^\S+@\S+\.\S+$/;
    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setError("");
    setMessage("Demo login successful! (This is only a demonstration, not real authentication.)");
  }

  return (
    // Clicking the dark background closes the modal.
    <div className="modal-overlay" onClick={onClose}>
      {/* stopPropagation stops clicks inside the box from closing the modal */}
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <h2>Login to Majha Travels</h2>
        <p className="note">
          Demo only. No real account is created and nothing is saved.
        </p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
            />
          </div>

          {error && <p className="error-text">{error}</p>}
          {message && <p className="success-text">{message}</p>}

          <button type="submit" className="btn login-submit">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginModal;