import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { booksApi } from "../../api/booksApi.js";
import { rentalsApi } from "../../api/rentalsApi.js";
import { usersApi } from "../../api/usersApi.js";
import { BackButton } from "../../components/BackButton.jsx";
import { PageCard } from "../../components/PageCard.jsx";
import { StatusBanner } from "../../components/StatusBanner.jsx";

export function RentBookPage() {
  const [bookID, setBookID] = useState("");
  const [userID, setUserID] = useState("");
  const [users, setUsers] = useState([]);
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([usersApi.list(), booksApi.list()])
      .then(([userList, bookList]) => {
        setUsers(userList);
        setBooks(bookList);
      })
      .catch((err) => setError(err.message));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const rental = await rentalsApi.rentBook({ bookID, userID });
      navigate("/rent-success", { state: rental });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageCard title="Rent a Book" size="md">
      <StatusBanner type="error" message={error} />

      <form onSubmit={handleSubmit}>
        <label htmlFor="bookID" className="form-label">
          Book ID:
        </label>
        <input
          id="bookID"
          type="text"
          list="available-books"
          className="form-control"
          value={bookID}
          onChange={(e) => setBookID(e.target.value)}
          required
        />
        <datalist id="available-books">
          {books.map((book) => (
            <option key={book.bookID} value={book.bookID}>
              {book.name} ({book.copies} copies)
            </option>
          ))}
        </datalist>

        <label htmlFor="userID" className="form-label">
          User:
        </label>
        <select
          id="userID"
          className="form-control"
          value={userID}
          onChange={(e) => setUserID(e.target.value)}
          required
        >
          <option value="">-- Select User --</option>
          {users.map((u) => (
            <option key={u.userID} value={u.userID}>
              {u.userID} - {u.name}
            </option>
          ))}
        </select>

        <button type="submit" className="btn btn--blue" disabled={submitting}>
          {submitting ? "Renting..." : "Rent Book"}
        </button>
      </form>

      <BackButton to="/staff-dashboard" label="Back to Staff Dashboard" />
    </PageCard>
  );
}
