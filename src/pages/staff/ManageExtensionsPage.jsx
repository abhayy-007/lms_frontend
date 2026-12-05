import { useCallback, useEffect, useState } from "react";
import { rentalsApi } from "../../api/rentalsApi.js";
import { BackButton } from "../../components/BackButton.jsx";
import { DataTable } from "../../components/DataTable.jsx";
import { PageCard } from "../../components/PageCard.jsx";
import { StatusBanner } from "../../components/StatusBanner.jsx";

export function ManageExtensionsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [processingId, setProcessingId] = useState(null);

  const loadPending = useCallback(async () => {
    try {
      const list = await rentalsApi.listPendingExtensions();
      setRequests(list);
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPending();
  }, [loadPending]);

  const handleAction = async (rentID, action) => {
    setStatus({ type: "", message: "" });
    setProcessingId(rentID);
    try {
      const res = await rentalsApi.handleExtension(rentID, action);
      setStatus({ type: "success", message: res.message });
      await loadPending();
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setProcessingId(null);
    }
  };

  const columns = [
    { key: "rentID", label: "Rent ID" },
    { key: "bookID", label: "Book ID" },
    { key: "userID", label: "User ID" },
    { key: "dueDate", label: "Current Due Date" },
    { key: "extensionRequestDate", label: "Request Date" },
    {
      key: "action",
      label: "Action",
      render: (row) => (
        <>
          <button
            type="button"
            className="btn btn--green btn--inline"
            disabled={processingId === row.rentID}
            onClick={() => handleAction(row.rentID, "approve")}
          >
            Approve
          </button>
          <button
            type="button"
            className="btn btn--red btn--inline"
            disabled={processingId === row.rentID}
            onClick={() => handleAction(row.rentID, "reject")}
          >
            Reject
          </button>
        </>
      ),
    },
  ];

  return (
    <PageCard title="Pending Extension Requests" size="lg">
      <StatusBanner type={status.type} message={status.message} />

      {loading ? (
        <p>Loading extension requests...</p>
      ) : (
        <DataTable
          columns={columns}
          rows={requests}
          rowKey={(row) => row.rentID}
          emptyMessage="No pending extension requests."
        />
      )}

      <BackButton to="/staff-dashboard" label="Back to Staff Dashboard" />
    </PageCard>
  );
}
