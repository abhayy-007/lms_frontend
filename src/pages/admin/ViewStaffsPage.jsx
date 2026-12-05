import { useEffect, useState } from "react";
import { staffApi } from "../../api/staffApi.js";
import { BackButton } from "../../components/BackButton.jsx";
import { DataTable } from "../../components/DataTable.jsx";
import { PageCard } from "../../components/PageCard.jsx";
import { SearchBar } from "../../components/SearchBar.jsx";
import { StatusBanner } from "../../components/StatusBanner.jsx";
import { useTableSearch } from "../../components/useTableSearch.js";

const STAFF_COLUMNS = [
  { key: "staffID", label: "Staff ID" },
  { key: "name", label: "Name" },
  { key: "contact", label: "Contact" },
];
const SEARCH_KEYS = ["staffID", "name", "contact"];

export function ViewStaffsPage() {
  const [staffs, setStaffs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { query, setQuery, filteredItems } = useTableSearch(staffs, SEARCH_KEYS);

  useEffect(() => {
    staffApi
      .list()
      .then(setStaffs)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageCard title="All Staffs" size="lg">
      <StatusBanner type="error" message={error} />

      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Search for staff..."
      />

      {loading ? (
        <p>Loading staff records...</p>
      ) : (
        <DataTable
          columns={STAFF_COLUMNS}
          rows={filteredItems}
          rowKey={(row) => row.staffID}
          emptyMessage="No staff records found."
        />
      )}

      <BackButton to="/admin-dashboard" label="Back to Admin Dashboard" />
    </PageCard>
  );
}
