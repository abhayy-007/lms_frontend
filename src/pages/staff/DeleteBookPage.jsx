import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { booksApi } from "../../api/booksApi.js";
import { BackButton } from "../../components/BackButton.jsx";
import { PageCard } from "../../components/PageCard.jsx";
import { StatusBanner } from "../../components/StatusBanner.jsx";

export function DeleteBookPage() {
  const [bookID, setBookID] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await booksApi.remove(bookID);
      navigate("/staff-dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageCard title="Delete Book" size="md">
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

        <button type="submit" className="btn btn--red" disabled={submitting}>
          {submitting ? "Deleting..." : "Delete Book"}
        </button>
      </form>

      <BackButton to="/staff-dashboard" label="Back to Staff Dashboard" />
    </PageCard>
  );
}
