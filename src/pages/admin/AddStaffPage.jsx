import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { staffApi } from "../../api/staffApi.js";
import { BackButton } from "../../components/BackButton.jsx";
import { PageCard } from "../../components/PageCard.jsx";
import { StatusBanner } from "../../components/StatusBanner.jsx";

export function AddStaffPage() {
  const [form, setForm] = useState({
    staffID: "",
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
      await staffApi.create(form);
      navigate("/admin-dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageCard title="Add New Staff" size="md">
      <StatusBanner type="error" message={error} />

      <form onSubmit={handleSubmit}>
        <label htmlFor="staffID" className="form-label">
          Staff ID:
        </label>
        <input
          id="staffID"
          type="text"
          className="form-control"
          value={form.staffID}
          onChange={updateField("staffID")}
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
          type="text"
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
          {submitting ? "Adding..." : "Add Staff"}
        </button>
      </form>

      <BackButton to="/admin-dashboard" label="Back to Admin Dashboard" />
    </PageCard>
  );
}
