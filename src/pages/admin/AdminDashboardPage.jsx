import { DashboardMenu } from "../../components/DashboardMenu.jsx";

const ADMIN_MENU_ITEMS = [
  { to: "/add-admin", label: "Add Admin" },
  { to: "/add-staff", label: "Add Staff" },
  { to: "/delete-staff", label: "Delete Staff" },
  { to: "/view-staffs", label: "View All Staff" },
];

export function AdminDashboardPage() {
  return <DashboardMenu title="Welcome Admin!" items={ADMIN_MENU_ITEMS} />;
}
