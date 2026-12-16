import { useState } from "react";
import Hero from "../components/Hero.jsx";
import "./Home.css";

// Arrays of sample data. map() turns each array into a row of cards below.
const features = [
  { icon: "🗺️", title: "Easy Travel Planning", text: "Search flights, hotels and packages in one place." },
  { icon: "📍", title: "Popular Destinations", text: "Explore well-loved Indian and international destinations." },
  { icon: "🧾", title: "Simple Booking Experience", text: "Fill in a short form and receive a booking reference." },
  { icon: "📒", title: "Convenient Booking Management", text: "View and remove your demo bookings on one page." },
];

// Fictional reviews for demonstration only.
const reviews = [
  {
    id: 1,
    name: "Simran K.",
    destination: "Amritsar",
    rating: 5,
    text: "The search and booking form were quick and easy to use.",
  },
  {
    id: 2,
    name: "Rahul M.",
    destination: "Manali",
    rating: 4,
    text: "Clear package details and a simple itinerary made planning easy.",
  },
  {
    id: 3,
    name: "Aisha P.",
    destination: "Goa",
    rating: 5,
    text: "I liked how the hotel cards showed amenities and prices clearly.",
  },
];

function Home() {
  // State for the newsletter form
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [newsletterError, setNewsletterError] = useState("");

  // Runs when the newsletter form is submitted
  function handleSubscribe(event) {
    event.preventDefault();

    const emailPattern = /^\S+@\S+\.\S+$/;
    if (!emailPattern.test(email)) {
      setNewsletterError("Please enter a valid email address.");
      setSubscribed(false);
      return;
    }

    setNewsletterError("");
    setSubscribed(true);
    setEmail("");
  }

  return (
    <main>
      <Hero />

      {/* Why Choose Us */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Why Travel With Majha Travels?</h2>
          <p className="section-subtitle">Everything you need to plan a trip, in one simple website.</p>

          <div className="grid-4">
            {features.map((feature) => (
              <div key={feature.title} className="card feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="section section-light">
        <div className="container">
          <h2 className="section-title">What Travellers Say</h2>
          <p className="section-subtitle">These are fictional reviews for demonstration purposes.</p>

          <div className="grid-3">
            {reviews.map((review) => (
              <div key={review.id} className="card review-card">
                {/* "★" repeated as many times as the rating */}
                <div className="review-stars">{"★".repeat(review.rating)}</div>
                <p className="review-text">"{review.text}"</p>
                <h4>{review.name}</h4>
                <p className="review-dest">Visited {review.destination}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <div className="container">
          <h2>Get Travel Inspiration in Your Inbox</h2>

          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="btn">Subscribe</button>
          </form>

          {newsletterError && <p className="newsletter-error">{newsletterError}</p>}
          {subscribed && <p className="newsletter-success">Thank you for subscribing!</p>}
        </div>
      </section>
    </main>
  );
}

export default Home;