import { useState } from "react";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { BackButton } from "../../components/BackButton.jsx";
import { PageCard } from "../../components/PageCard.jsx";
import { StatusBanner } from "../../components/StatusBanner.jsx";
import { ROLE_HOME_ROUTE, useAuth } from "../../context/AuthContext.jsx";

export function UserLoginPage() {
  const [userID, setUserID] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, loginUser } = useAuth();

  if (user) {
    return <Navigate to={ROLE_HOME_ROUTE[user.role] || "/user-dashboard"} replace />;
  }

  const registered = searchParams.get("registered") === "true";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await loginUser({ userID, password });
      navigate("/user-dashboard", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageCard title="User Login" size="sm">
      {registered && (
        <StatusBanner
          type="success"
          message="Registration successful! Please login."
        />
      )}
      <StatusBanner type="error" message={error} />

      <form onSubmit={handleSubmit}>
        <label htmlFor="userID" className="form-label">
          User ID:
        </label>
        <input
          id="userID"
          type="text"
          className="form-control"
          value={userID}
          onChange={(e) => setUserID(e.target.value)}
          required
        />

        <label htmlFor="password" className="form-label">
          Password:
        </label>
        <input
          id="password"
          type="password"
          className="form-control"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="btn btn--green" disabled={submitting}>
          {submitting ? "Logging in..." : "Login"}
        </button>
      </form>

      <BackButton to="/register-user" label="Don't have an account? Register" />
      <BackButton
        to="/admin-login"
        label="Admin / Staff Login"
        variant="dark-slate"
      />
    </PageCard>
  );
}
