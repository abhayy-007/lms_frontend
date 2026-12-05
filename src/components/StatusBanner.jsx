export function StatusBanner({ type = "error", message }) {
  if (!message) return null;
  return <div className={`status-banner status-banner--${type}`}>{message}</div>;
}
