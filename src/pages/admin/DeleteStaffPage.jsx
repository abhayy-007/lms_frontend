import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { staffApi } from "../../api/staffApi.js";
import { BackButton } from "../../components/BackButton.jsx";
import { PageCard } from "../../components/PageCard.jsx";
import { StatusBanner } from "../../components/StatusBanner.jsx";

export function DeleteStaffPage() {
  const [staffID, setStaffID] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await staffApi.remove(staffID);
      navigate("/admin-dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageCard title="Delete Staff" size="md">
      <StatusBanner type="error" message={error} />

      <form onSubmit={handleSubmit}>
        <label htmlFor="staffID" className="form-label">
          Staff ID:
        </label>
        <input
          id="staffID"
          type="text"
          className="form-control"
          value={staffID}
          onChange={(e) => setStaffID(e.target.value)}
          required
        />

        <button type="submit" className="btn btn--red" disabled={submitting}>
          {submitting ? "Deleting..." : "Delete Staff"}
        </button>
      </form>

      <BackButton to="/admin-dashboard" label="Back to Admin Dashboard" />
    </PageCard>
  );
}
