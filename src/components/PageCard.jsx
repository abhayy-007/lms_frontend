export function PageCard({ title, size = "md", children }) {
  return (
    <div className={`card card--${size}`}>
      {title && <h1>{title}</h1>}
      {children}
    </div>
  );
}
