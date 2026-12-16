import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Flights from "./pages/Flights.jsx";
import Hotels from "./pages/Hotels.jsx";
import Packages from "./pages/Packages.jsx";
import Destinations from "./pages/Destinations.jsx";
import MyBookings from "./pages/MyBookings.jsx";
import "./App.css";

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />

      {/* Routes looks at the current web address and shows the matching page.
          Route path="/flights" means: when the address ends in /flights, show Flights. */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/flights" element={<Flights />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/my-bookings" element={<MyBookings />} />

        {/* path="*" matches any address that is not listed above */}
        <Route
          path="*"
          element={
            <main className="not-found">
              <h1>404</h1>
              <p>Sorry, this page does not exist.</p>
            </main>
          }
        />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
