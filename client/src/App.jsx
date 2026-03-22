import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import Navbar from "./components/navbar/Navbar";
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

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/books" element={<Books />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/orders" element={<Orders />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/admin/dashboard" element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        } />

        <Route path="/admin/books" element={
          <AdminRoute>
            <ManageBooks />
          </AdminRoute>
        } />

        <Route path="/admin/managecategories" element={
          <AdminRoute>
            <ManageCategories />
          </AdminRoute>
        } />

        <Route path="/admin/users" element={
          <AdminRoute>
            <ManageUsers />
          </AdminRoute>
        } />

        <Route path="/admin/orders" element={
          <AdminRoute>
            <ManageOrders />
          </AdminRoute>
        } />

        <Route path="/admin/create-admin" element={
          <AdminRoute>
            <Admin />
          </AdminRoute>
        } />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
