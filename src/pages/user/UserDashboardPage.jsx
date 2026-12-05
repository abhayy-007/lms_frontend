import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { booksApi } from "../../api/booksApi.js";
import { rentalsApi } from "../../api/rentalsApi.js";
import { DataTable } from "../../components/DataTable.jsx";
import { PageCard } from "../../components/PageCard.jsx";
import { SearchBar } from "../../components/SearchBar.jsx";
import { StatusBanner } from "../../components/StatusBanner.jsx";
import { useTableSearch } from "../../components/useTableSearch.js";
import { useAuth } from "../../context/AuthContext.jsx";

const BOOK_COLUMNS = [
  { key: "bookID", label: "Book ID" },
  { key: "category", label: "Category" },
  { key: "name", label: "Name" },
  { key: "author", label: "Author" },
  { key: "copies", label: "Available Copies" },
];
const BOOK_SEARCH_KEYS = ["bookID", "category", "name", "author", "copies"];

export function UserDashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [books, setBooks] = useState([]);
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [requestingId, setRequestingId] = useState(null);

  const { query, setQuery, filteredItems: filteredBooks } = useTableSearch(
    books,
    BOOK_SEARCH_KEYS
  );

  const loadDashboard = useCallback(async () => {
    try {
      const [bookList, rentalList] = await Promise.all([
        booksApi.list(),
        rentalsApi.listMine(),
      ]);
      setBooks(bookList);
      setRentals(rentalList);
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleRequestExtension = async (rentID) => {
    setStatus({ type: "", message: "" });
    setRequestingId(rentID);
    try {
      const res = await rentalsApi.requestExtension(rentID);
      setStatus({ type: "success", message: res.message });
      await loadDashboard();
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setRequestingId(null);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/user-login", { replace: true });
  };

  const rentalColumns = [
    { key: "bookName", label: "Book Name" },
    { key: "rentDate", label: "Rent Date" },
    { key: "dueDate", label: "Due Date" },
    {
      key: "returned",
      label: "Status",
      render: (row) => (
        <span
          className={`badge ${row.returned ? "badge--returned" : "badge--active"}`}
        >
          {row.returned ? "Returned" : "Active"}
        </span>
      ),
    },
    {
      key: "extension",
      label: "Extension",
      render: (row) => {
        if (row.returned) return "--";
        if (row.extensionStatus === "pending") {
          return <span className="badge badge--pending">Pending</span>;
        }
        if (row.extensionStatus === "approved") {
          return <span className="badge badge--approved">Approved</span>;
        }
        return (
          <>
            {row.extensionStatus === "rejected" && (
              <span className="badge badge--rejected" style={{ marginRight: 8 }}>
                Rejected
              </span>
            )}
            <button
              type="button"
              className="btn btn--green btn--inline"
              disabled={requestingId === row.rentID}
              onClick={() => handleRequestExtension(row.rentID)}
            >
              {requestingId === row.rentID
                ? "Requesting..."
                : "Request Extension (+7 days)"}
            </button>
          </>
        );
      },
    },
  ];

  return (
    <PageCard title={`Welcome, ${user?.id || ""}!`} size="lg">
      <StatusBanner type={status.type} message={status.message} />

      <h2>Browse Books</h2>
      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Search for books..."
      />

      {loading ? (
        <p>Loading library catalog...</p>
      ) : (
        <DataTable
          columns={BOOK_COLUMNS}
          rows={filteredBooks}
          rowKey={(row) => row.bookID}
          emptyMessage="No books found"
        />
      )}

      <h2>My Rentals</h2>
      {loading ? (
        <p>Loading rentals...</p>
      ) : (
        <DataTable
          columns={rentalColumns}
          rows={rentals}
          rowKey={(row) => row.rentID}
          emptyMessage="No rentals found"
        />
      )}

      <button type="button" onClick={handleLogout} className="btn btn--slate">
        Logout
      </button>
    </PageCard>
  );
}
