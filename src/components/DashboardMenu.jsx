import { Link, useNavigate } from "react-router-dom";
import { PageCard } from "./PageCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export function DashboardMenu({ title, items }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/user-login", { replace: true });
  };

  return (
    <PageCard title={title} size="md">
      {items.map((item) => (
        <Link key={item.to} to={item.to} className="btn btn--outline-green">
          {item.label}
        </Link>
      ))}
      <button
        type="button"
        onClick={handleLogout}
        className="btn btn--outline-green"
      >
        Logout
      </button>
    </PageCard>
  );
}
