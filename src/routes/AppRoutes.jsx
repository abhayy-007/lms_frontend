import { Navigate, Route, Routes } from "react-router-dom";
import { ProtectedRoute } from "../components/ProtectedRoute.jsx";
import { AddAdminPage } from "../pages/admin/AddAdminPage.jsx";
import { AddStaffPage } from "../pages/admin/AddStaffPage.jsx";
import { AdminDashboardPage } from "../pages/admin/AdminDashboardPage.jsx";
import { DeleteStaffPage } from "../pages/admin/DeleteStaffPage.jsx";
import { ViewStaffsPage } from "../pages/admin/ViewStaffsPage.jsx";
import { AdminStaffLoginPage } from "../pages/auth/AdminStaffLoginPage.jsx";
import { UserLoginPage } from "../pages/auth/UserLoginPage.jsx";
import { UserRegisterPage } from "../pages/auth/UserRegisterPage.jsx";
import { AddBookPage } from "../pages/staff/AddBookPage.jsx";
import { DeleteBookPage } from "../pages/staff/DeleteBookPage.jsx";
import { ManageExtensionsPage } from "../pages/staff/ManageExtensionsPage.jsx";
import { RentBookPage } from "../pages/staff/RentBookPage.jsx";
import { RentSuccessPage } from "../pages/staff/RentSuccessPage.jsx";
import { ReturnBookPage } from "../pages/staff/ReturnBookPage.jsx";
import { StaffDashboardPage } from "../pages/staff/StaffDashboardPage.jsx";
import { UpdateBookPage } from "../pages/staff/UpdateBookPage.jsx";
import { ViewBooksPage } from "../pages/staff/ViewBooksPage.jsx";
import { UserDashboardPage } from "../pages/user/UserDashboardPage.jsx";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<UserLoginPage />} />
      <Route path="/user-login" element={<UserLoginPage />} />
      <Route path="/register-user" element={<UserRegisterPage />} />
      <Route path="/admin-login" element={<AdminStaffLoginPage />} />

      <Route
        path="/user-dashboard"
        element={
          <ProtectedRoute allowedRoles={["user"]}>
            <UserDashboardPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin-dashboard"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/add-admin"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AddAdminPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/add-staff"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AddStaffPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/delete-staff"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <DeleteStaffPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/view-staffs"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <ViewStaffsPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/staff-dashboard"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <StaffDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/add-book"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <AddBookPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/delete-book"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <DeleteBookPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/update-book"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <UpdateBookPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/view-books"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <ViewBooksPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/rent-book"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <RentBookPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/rent-success"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <RentSuccessPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/return-book"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <ReturnBookPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/manage-extensions"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <ManageExtensionsPage />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/user-login" replace />} />
    </Routes>
  );
}
