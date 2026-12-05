import { Link } from "react-router-dom";

export function BackButton({ to, label, variant = "slate" }) {
  return (
    <Link to={to} className={`btn btn--${variant}`}>
      {label}
    </Link>
  );
}
