import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Books from "./pages/Books";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import AdminDashboard from "./pages/AdminDashboard";
import Profile from "./pages/Profile";
import ManageUsers from "./pages/ManageUsers";
import ManageOrders from "./pages/ManageOrders";
import ManageBooks from "./pages/ManageBooks";
import AdminRoute from "./components/adminroute/AdminRoute";
import Admin from "./pages/Admin";
import ManageCategories from "./pages/ManageCategories";
import Unauthorized from "./pages/Unauthorized";
import NotFound from "./pages/NotFound";
import MainLayout from "./layout/MainLayout";
import ResetPassword from "./pages/ResetPassword";

function App() {
  return (
    <BrowserRouter>

      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/profile" element={<Profile />} />

          <Route path="/admin/dashboard" element={
            <AdminRoute allowedRoles={["admin", "super-admin"]}>
              <AdminDashboard />
            </AdminRoute>
          } />

          <Route path="/admin/books" element={
            <AdminRoute allowedRoles={["admin", "super-admin"]}>
              <ManageBooks />
            </AdminRoute>
          } />

          <Route path="/admin/managecategories" element={
            <AdminRoute allowedRoles={["admin", "super-admin"]}>
              <ManageCategories />
            </AdminRoute>
          } />

          <Route path="/admin/users" element={
            <AdminRoute allowedRoles={["admin", "super-admin"]}>
              <ManageUsers />
            </AdminRoute>
          } />

          <Route path="/admin/orders" element={
            <AdminRoute allowedRoles={["admin", "super-admin"]}>
              <ManageOrders />
            </AdminRoute>
          } />

          <Route path="/admin/create-admin" element={
            <AdminRoute allowedRoles={["admin", "super-admin"]}>
              <Admin />
            </AdminRoute>
          } />
        </Route>

        <Route path="/reset-password/:token" element={<ResetPassword />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
