import { useCallback, useEffect, useState } from "react";
import { rentalsApi } from "../../api/rentalsApi.js";
import { BackButton } from "../../components/BackButton.jsx";
import { DataTable } from "../../components/DataTable.jsx";
import { PageCard } from "../../components/PageCard.jsx";
import { StatusBanner } from "../../components/StatusBanner.jsx";

export function ReturnBookPage() {
  const [rentID, setRentID] = useState("");
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const loadActiveRentals = useCallback(async () => {
    try {
      const list = await rentalsApi.listAll({ activeOnly: true });
      setRentals(list);
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadActiveRentals();
  }, [loadActiveRentals]);

  const handleReturn = async (targetRentId) => {
    setStatus({ type: "", message: "" });
    setSubmitting(true);
    try {
      const res = await rentalsApi.returnBook(targetRentId);
      setStatus({ type: "success", message: res.message });
      setRentID("");
      await loadActiveRentals();
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleReturn(rentID);
  };

  const columns = [
    { key: "rentID", label: "Rent ID" },
    { key: "bookID", label: "Book ID" },
    { key: "borrowerName", label: "Borrower" },
    { key: "dueDate", label: "Due Date" },
    {
      key: "action",
      label: "Action",
      render: (row) => (
        <button
          type="button"
          className="btn btn--blue btn--inline"
          disabled={submitting}
          onClick={() => handleReturn(row.rentID)}
        >
          Return
        </button>
      ),
    },
  ];

  return (
    <PageCard title="Return a Book" size="lg">
      <StatusBanner type={status.type} message={status.message} />

      <form onSubmit={handleSubmit}>
        <label htmlFor="rentID" className="form-label">
          Rent ID:
        </label>
        <input
          id="rentID"
          type="text"
          className="form-control"
          value={rentID}
          onChange={(e) => setRentID(e.target.value)}
          required
        />

        <button type="submit" className="btn btn--blue" disabled={submitting}>
          {submitting ? "Processing..." : "Return Book"}
        </button>
      </form>

      <h2>Active Rentals</h2>
      {loading ? (
        <p>Loading active rentals...</p>
      ) : (
        <DataTable
          columns={columns}
          rows={rentals}
          rowKey={(row) => row.rentID}
          emptyMessage="No active rentals found."
        />
      )}

      <BackButton to="/staff-dashboard" label="Back to Staff Dashboard" />
    </PageCard>
  );
}
