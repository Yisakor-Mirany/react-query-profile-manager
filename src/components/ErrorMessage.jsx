export default function ErrorMessage({ message }) {
  return (
    <div className="error-banner" role="alert">
      <strong>Error:</strong> {message ?? "Something went wrong. Please try again."}
    </div>
  );
}
