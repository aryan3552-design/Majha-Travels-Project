import { useState } from "react";
import { useLocation } from "react-router-dom";
import { getPackages } from "../api/travel.js";
import { useFetch } from "../hooks/useFetch.js";
import Status from "../components/Status.jsx";
import BookingForm from "../components/BookingForm.jsx";
import "../components/SearchForm.css";
import "./Packages.css";

function Packages() {
  const { data, error, loading, retry } = useFetch(getPackages);
  const packages = data || [];

  // Read the search details sent from the homepage, if any.
  const location = useLocation();
  const incoming = location.state || {};

  // openPackageId: which package's itinerary is open. null means none.
  const [openPackageId, setOpenPackageId] = useState(null);
  // bookingPackage: the package being booked. null means no popup.
  const [bookingPackage, setBookingPackage] = useState(null);

  return (
    <main>
      <div className="page-header">
        <h1>Holiday Packages</h1>
        <p>All package prices shown are SAMPLE prices for demonstration only.</p>
      </div>

      <section className="section">
        <div className="container">
          {incoming.destination && (
            <p className="note">
              You searched for {incoming.destination}. All sample packages are listed below.
            </p>
          )}

          <Status loading={loading} error={error} onRetry={retry} />

          <div className="grid-3">
            {/* map() creates one card for each package */}
            {packages.map((pkg) => (
              <div key={pkg.id} className="card package-card">
                <img src={pkg.image} alt={pkg.name} className="package-image" />

                <div className="package-body">
                  <h3>{pkg.name}</h3>
                  <p className="muted">{pkg.duration}</p>
                  <p>{pkg.description}</p>

                  <p className="price">
                    ₹{pkg.pricePerPerson.toLocaleString("en-IN")}{" "}
                    <span className="muted">per person (sample price)</span>
                  </p>

                  <div className="package-actions">
                    <button
                      className="btn btn-outline btn-small"
                      onClick={() => setOpenPackageId(openPackageId === pkg.id ? null : pkg.id)}
                    >
                      View Details
                    </button>
                    <button className="btn btn-small" onClick={() => setBookingPackage(pkg)}>
                      Book Package
                    </button>
                  </div>

                  {/* Conditional rendering: the itinerary appears only for the open package */}
                  {openPackageId === pkg.id && (
                    <div className="package-itinerary">
                      <h4>Itinerary</h4>
                      <ol>
                        {pkg.itinerary.map((day) => (
                          <li key={day}>{day}</li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {bookingPackage && (
        <BookingForm
          category="Holiday Package"
          serviceName={`${bookingPackage.name} (${bookingPackage.duration})`}
          unitPrice={bookingPackage.pricePerPerson}
          defaultDate={incoming.travelDate || ""}
          defaultTravelers={1}
          onClose={() => setBookingPackage(null)}
        />
      )}
    </main>
  );
}

export default Packages;