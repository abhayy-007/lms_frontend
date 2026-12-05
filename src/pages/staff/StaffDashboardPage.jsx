import { DashboardMenu } from "../../components/DashboardMenu.jsx";

const STAFF_MENU_ITEMS = [
  { to: "/add-book", label: "Add Book" },
  { to: "/delete-book", label: "Delete Book" },
  { to: "/update-book", label: "Update Book Copies" },
  { to: "/view-books", label: "View All Books" },
  { to: "/rent-book", label: "Rent Book" },
  { to: "/return-book", label: "Return Book" },
  { to: "/manage-extensions", label: "Pending Extensions" },
];

export function StaffDashboardPage() {
  return <DashboardMenu title="Welcome Staff!" items={STAFF_MENU_ITEMS} />;
}
