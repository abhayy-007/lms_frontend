import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "../../api/authApi.js";
import { BackButton } from "../../components/BackButton.jsx";
import { PageCard } from "../../components/PageCard.jsx";
import { StatusBanner } from "../../components/StatusBanner.jsx";

export function AddAdminPage() {
  const [form, setForm] = useState({
    id: "",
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
      await authApi.registerAdmin(form);
      navigate("/admin-dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageCard title="Add New Admin" size="md">
      <StatusBanner type="error" message={error} />

      <form onSubmit={handleSubmit}>
        <label htmlFor="id" className="form-label">
          Admin ID:
        </label>
        <input
          id="id"
          type="text"
          className="form-control"
          value={form.id}
          onChange={updateField("id")}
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
          {submitting ? "Creating..." : "Create Admin"}
        </button>
      </form>

      <BackButton to="/admin-dashboard" label="Back to Admin Dashboard" />
    </PageCard>
  );
}
