import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "../../api/authApi.js";
import { BackButton } from "../../components/BackButton.jsx";
import { PageCard } from "../../components/PageCard.jsx";
import { StatusBanner } from "../../components/StatusBanner.jsx";

export function UserRegisterPage() {
  const [form, setForm] = useState({
    userID: "",
    name: "",
    password: "",
    contact: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const updateField = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await authApi.registerUser(form);
      navigate("/user-login?registered=true", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageCard title="User Registration" size="sm">
      <StatusBanner type="error" message={error} />

      <form onSubmit={handleSubmit}>
        <label htmlFor="userID" className="form-label">
          User ID:
        </label>
        <input
          id="userID"
          type="text"
          className="form-control"
          value={form.userID}
          onChange={updateField("userID")}
          required
        />

        <label htmlFor="name" className="form-label">
          Name:
        </label>
        <input
          id="name"
          type="text"
          className="form-control"
          value={form.name}
          onChange={updateField("name")}
          required
        />

        <label htmlFor="password" className="form-label">
          Password:
        </label>
        <input
          id="password"
          type="password"
          className="form-control"
          value={form.password}
          onChange={updateField("password")}
          required
        />

        <label htmlFor="contact" className="form-label">
          Contact:
        </label>
        <input
          id="contact"
          type="text"
          className="form-control"
          value={form.contact}
          onChange={updateField("contact")}
          required
        />

        <button type="submit" className="btn btn--green" disabled={submitting}>
          {submitting ? "Registering..." : "Register"}
        </button>
      </form>

      <BackButton to="/user-login" label="Already have an account? Login" />
    </PageCard>
  );
}
