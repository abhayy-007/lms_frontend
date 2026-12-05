import { useState } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { PageCard } from "../../components/PageCard.jsx";
import { StatusBanner } from "../../components/StatusBanner.jsx";
import { ROLE_HOME_ROUTE, useAuth } from "../../context/AuthContext.jsx";

export function AdminStaffLoginPage() {
  const [userType, setUserType] = useState("admin");
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, loginAdminOrStaff } = useAuth();

  if (user) {
    return <Navigate to={ROLE_HOME_ROUTE[user.role] || "/user-login"} replace />;
  }

  const registered = searchParams.get("registered") === "true";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const loggedIn = await loginAdminOrStaff({ userType, id, password });
      navigate(ROLE_HOME_ROUTE[loggedIn.role], { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageCard title="Login" size="sm">
      {registered && (
        <StatusBanner
          type="success"
          message="Registration successful! Please login."
        />
      )}
      <StatusBanner type="error" message={error} />

      <form onSubmit={handleSubmit}>
        <label htmlFor="role" className="form-label">
          Role:
        </label>
        <select
          id="role"
          className="form-control"
          value={userType}
          onChange={(e) => setUserType(e.target.value)}
          required
        >
          <option value="admin">Admin</option>
          <option value="staff">Staff</option>
        </select>

        <label htmlFor="username" className="form-label">
          ID:
        </label>
        <input
          id="username"
          type="text"
          className="form-control"
          value={id}
          onChange={(e) => setId(e.target.value)}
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

      <div className="helper-links">
        <p>
          Are you a library member? <Link to="/user-login">User Login</Link>
        </p>
      </div>
    </PageCard>
  );
}
