export default function Status({ loading, error, empty, onRetry }) {
  if (loading) return <p className="py-8 text-slate-600">Loading...</p>;
  if (error) {
    return (
      <div role="alert" className="py-8 text-red-700">
        <p>{error}</p>
        {onRetry && (
          <button type="button" onClick={onRetry} className="btn btn-secondary mt-2">
            Try again
          </button>
        )}
      </div>
    );
  }
  return empty ? <p className="py-8 text-slate-600">{empty}</p> : null;
}
