import { useEffect, useState } from "react";
import { booksApi } from "../../api/booksApi.js";
import { BackButton } from "../../components/BackButton.jsx";
import { DataTable } from "../../components/DataTable.jsx";
import { PageCard } from "../../components/PageCard.jsx";
import { SearchBar } from "../../components/SearchBar.jsx";
import { StatusBanner } from "../../components/StatusBanner.jsx";
import { useTableSearch } from "../../components/useTableSearch.js";

const BOOK_COLUMNS = [
  { key: "bookID", label: "Book ID" },
  { key: "category", label: "Category" },
  { key: "name", label: "Name" },
  { key: "author", label: "Author" },
  { key: "copies", label: "Copies" },
];
const SEARCH_KEYS = ["bookID", "category", "name", "author", "copies"];

export function ViewBooksPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { query, setQuery, filteredItems } = useTableSearch(books, SEARCH_KEYS);

  useEffect(() => {
    booksApi
      .list()
      .then(setBooks)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageCard title="All Books" size="lg">
      <StatusBanner type="error" message={error} />

      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Search for books..."
      />

      {loading ? (
        <p>Loading books...</p>
      ) : (
        <DataTable
          columns={BOOK_COLUMNS}
          rows={filteredItems}
          rowKey={(row) => row.bookID}
          emptyMessage="No books found"
        />
      )}

      <BackButton to="/staff-dashboard" label="Back to Staff Dashboard" />
    </PageCard>
  );
}
