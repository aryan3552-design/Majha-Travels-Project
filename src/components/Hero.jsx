import { useState } from "react";
import SearchForm from "./SearchForm.jsx";
import "./Hero.css";

// The tab names. Each one is passed to SearchForm as its "type".
const tabs = ["Flights", "Hotels", "Holiday Packages"];

function Hero() {
  // useState: activeTab stores the currently selected tab. "Flights" is the starting value.
  // setActiveTab changes it, and React then redraws the part of the page that uses it.
  const [activeTab, setActiveTab] = useState("Flights");

  return (
    <section className="hero">
      <div className="hero-overlay">
        <div className="container hero-content">
          <h1>Discover Your Next Adventure</h1>
          <p>Explore amazing destinations and plan your next journey with Majha Travels.</p>

          <div className="search-panel">
            <div className="tabs">
              {/* map() creates one tab button for each name in the array */}
              {tabs.map((tab) => (
                <button
                  key={tab}
                  className={activeTab === tab ? "tab active" : "tab"}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* The form changes automatically when activeTab changes */}
            <SearchForm type={activeTab} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;