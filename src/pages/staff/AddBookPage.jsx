import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { booksApi } from "../../api/booksApi.js";
import { BackButton } from "../../components/BackButton.jsx";
import { PageCard } from "../../components/PageCard.jsx";
import { StatusBanner } from "../../components/StatusBanner.jsx";

export function AddBookPage() {
  const [form, setForm] = useState({
    bookID: "",
    category: "",
    name: "",
    author: "",
    copies: "",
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
      await booksApi.create({
        ...form,
        copies: Number(form.copies),
      });
      navigate("/staff-dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageCard title="Add New Book" size="md">
      <StatusBanner type="error" message={error} />

      <form onSubmit={handleSubmit}>
        <label htmlFor="bookID" className="form-label">
          Book ID:
        </label>
        <input
          id="bookID"
          type="text"
          className="form-control"
          value={form.bookID}
          onChange={updateField("bookID")}
          required
        />

        <label htmlFor="category" className="form-label">
          Category:
        </label>
        <input
          id="category"
          type="text"
          className="form-control"
          value={form.category}
          onChange={updateField("category")}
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

        <label htmlFor="author" className="form-label">
          Author:
        </label>
        <input
          id="author"
          type="text"
          className="form-control"
          value={form.author}
          onChange={updateField("author")}
          required
        />

        <label htmlFor="copies" className="form-label">
          Copies:
        </label>
        <input
          id="copies"
          type="number"
          min="0"
          className="form-control"
          value={form.copies}
          onChange={updateField("copies")}
          required
        />

        <button type="submit" className="btn btn--green" disabled={submitting}>
          {submitting ? "Adding..." : "Add Book"}
        </button>
      </form>

      <BackButton to="/staff-dashboard" label="Back to Staff Dashboard" />
    </PageCard>
  );
}
