// Loading aur error message, har page par ek jaisa.
function Status({ loading, error, onRetry }) {
  if (loading) return <p className="section-subtitle" role="status">Loading...</p>;

  if (error) {
    return (
      <div className="note" role="alert">
        <p className="error-text">{error}</p>
        <button className="btn btn-small" onClick={onRetry}>Try Again</button>
      </div>
    );
  }

  return null;
}

export default Status;
