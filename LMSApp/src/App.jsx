import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";

import Dashboard from "./pages/user/Dashboard";
import ViewBooks from "./pages/user/ViewBooks";
import BookDetails from "./pages/user/BookDetails";
import SearchBooks from "./pages/user/SearchBooks";
import BorrowHistory from "./pages/user/BorrowHistory";
import Categories from "./pages/user/Categories";
import Reservations from "./pages/user/Reservations";
import Profile from "./pages/user/Profile";
import ChangePassword from "./pages/user/ChangePassword";
import Navbar from "./components/Navbar";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageBooks from "./pages/admin/ManageBooks";
import ManageCategories from "./pages/admin/ManageCategories";
import ManageUsers from "./pages/admin/ManageUsers";
import BorrowHistoryAdmin from "./pages/admin/BorrowHistoryAdmin";
import ReservationHistory from "./pages/admin/ReservationHistory";

function App() {

  const[searchTerm, setSearchTerm] = useState("");

  return (
    <BrowserRouter>

      <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>

      <Routes>

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* User */}
        <Route path="/" element={<Dashboard searchTerm={searchTerm}/>} />
        <Route path="/books" element={<ViewBooks searchTerm={searchTerm}/>} />
        <Route path="/books/:id" element={<BookDetails />} />
        <Route path="/search" element={<SearchBooks />} />
        <Route path="/borrow-history" element={<ProtectedRoute><BorrowHistory /></ProtectedRoute>} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/reservations" element={<ProtectedRoute><Reservations /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/change-password" element={<ProtectedRoute><ChangePassword /></ProtectedRoute>} />

        {/* Admin */}
        <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/books" element={<ProtectedRoute><ManageBooks /></ProtectedRoute>} />
        <Route path="/admin/categories" element={<ProtectedRoute><ManageCategories /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute><ManageUsers /></ProtectedRoute>} />
        <Route
          path="/admin/borrow-history"
          element={<ProtectedRoute><BorrowHistoryAdmin /></ProtectedRoute>}
        />
        <Route
          path="/admin/reservations"
          element={<ProtectedRoute><ReservationHistory /></ProtectedRoute>}
        />

      </Routes>

      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick pauseOnHover draggable/>
    </BrowserRouter>
  );
}

export default App;