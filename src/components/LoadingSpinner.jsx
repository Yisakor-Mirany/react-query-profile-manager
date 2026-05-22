export default function LoadingSpinner() {
  return (
    <div className="loading-container" role="status" aria-label="Loading profile">
      <div className="spinner" />
      <p className="loading-text">Loading profile…</p>
    </div>
  );
}
