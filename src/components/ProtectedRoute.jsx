import { Navigate } from "react-router-dom";
import { PageCard } from "./PageCard.jsx";
import { ROLE_HOME_ROUTE, useAuth } from "../context/AuthContext.jsx";

export function ProtectedRoute({ allowedRoles, children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <PageCard title="Loading..." size="sm">
        <p>Checking session...</p>
      </PageCard>
    );
  }

  if (!user) {
    return <Navigate to="/user-login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={ROLE_HOME_ROUTE[user.role] || "/user-login"} replace />;
  }

  return children;
}
