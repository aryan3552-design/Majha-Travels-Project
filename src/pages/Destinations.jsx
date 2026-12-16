import { useState } from "react";
import { getDestinations } from "../api/travel.js";
import { getWeather } from "../api/weather.js";
import { useFetch } from "../hooks/useFetch.js";
import Status from "../components/Status.jsx";
import DestinationCard from "../components/DestinationCard.jsx";
import "./Destinations.css";

function Destinations() {
  const { data, error, loading, retry } = useFetch(getDestinations);
  const destinations = data || [];
  // Live weather alag se aata hai, taaki wo fail ho to bhi page chalta rahe.
  const weather = useFetch(getWeather);

  // selectedId stores the id of the destination whose details are open.
  // null means no details are open.
  const [selectedId, setSelectedId] = useState(null);

  // find() returns the first destination whose id matches selectedId.
  const selected = destinations.find((d) => d.id === selectedId);

  return (
    <main>
      <div className="page-header">
        <h1>Explore Destinations</h1>
        <p>Discover sample destinations and sample trip prices.</p>
      </div>

      <section className="section">
        <div className="container">
          <p className="note">
            Prices shown are sample prices for demonstration only. Live weather by{" "}
            <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo.com</a>
          </p>

          {/* Conditional rendering: this block appears only when a destination is selected */}
          {selected && (
            <div className="card destination-details">
              <h2>{selected.name}</h2>
              <p>{selected.description}</p>

              <h4>Highlights</h4>
              <ul>
                {selected.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <p>
                <strong>Best time to visit:</strong> {selected.bestTime}
              </p>

              <button
                className="btn btn-outline btn-small"
                onClick={() => setSelectedId(null)}
              >
                Close Details
              </button>
            </div>
          )}

          <Status loading={loading} error={error} onRetry={retry} />

          <div className="grid-3">
            {destinations.map((destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                weather={weather.loading ? "Loading..." : weather.data?.[destination.name] || "Not available"}
                onExploreMore={setSelectedId}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Destinations;