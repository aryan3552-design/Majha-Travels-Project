import "./DestinationCard.css";

// "props" is a bag of data passed from the parent component.
function DestinationCard({ destination, weather, onExploreMore }) {
  return (
    <div className="card destination-card">
      <img
        src={destination.image}
        alt={destination.name}
        className="destination-image"
      />

      <div className="destination-body">
        <h3>{destination.name}</h3>
        <p className="destination-desc">{destination.description}</p>
        <p>Weather now: <strong>{weather}</strong></p>
        <p className="price">
          Sample trip from{" "}
          <strong>₹{destination.startingPrice.toLocaleString("en-IN")}</strong>
        </p>

        {/* Calls the function from the parent, passing this destination's id */}
        <button
          className="btn btn-small"
          onClick={() => onExploreMore(destination.id)}
        >
          Explore More
        </button>
      </div>
    </div>
  );
}

export default DestinationCard;