import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { booksApi } from "../../api/booksApi.js";
import { BackButton } from "../../components/BackButton.jsx";
import { PageCard } from "../../components/PageCard.jsx";
import { StatusBanner } from "../../components/StatusBanner.jsx";

export function UpdateBookPage() {
  const [bookID, setBookID] = useState("");
  const [copies, setCopies] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await booksApi.updateCopies(bookID, Number(copies));
      navigate("/staff-dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageCard title="Update Book Copies" size="md">
      <StatusBanner type="error" message={error} />

      <form onSubmit={handleSubmit}>
        <label htmlFor="bookID" className="form-label">
          Book ID:
        </label>
        <input
          id="bookID"
          type="text"
          className="form-control"
          value={bookID}
          onChange={(e) => setBookID(e.target.value)}
          required
        />

        <label htmlFor="copies" className="form-label">
          New Copies:
        </label>
        <input
          id="copies"
          type="number"
          min="1"
          className="form-control"
          value={copies}
          onChange={(e) => setCopies(e.target.value)}
          required
        />

        <button type="submit" className="btn btn--blue" disabled={submitting}>
          {submitting ? "Updating..." : "Update Copies"}
        </button>
      </form>

      <BackButton to="/staff-dashboard" label="Back to Staff Dashboard" />
    </PageCard>
  );
}
