import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Pages
import Landing from '../pages/Landing/Landing';
import UserLogin from '../pages/Login/UserLogin';
import AdminLogin from '../pages/Login/AdminLogin';
import Register from '../pages/Register/Register';
import ForgotPassword from '../pages/ForgotPassword/ForgotPassword';
import OTP from '../pages/OTP/OTP';
import ResetPassword from '../pages/ResetPassword/ResetPassword';
import AdminDashboard from '../pages/Admin/Dashboard/AdminDashboard';
import AdminProducts from '../pages/Admin/Products/AdminProducts';
import AdminCategories from '../pages/Admin/Categories/AdminCategories';
import AdminOrders from '../pages/Admin/Orders/AdminOrders';
import AdminCustomers from '../pages/Admin/Customers/AdminCustomers';
import AdminLayout from '../layouts/AdminLayout/AdminLayout';
import UserDashboard from '../pages/User/Dashboard/UserDashboard';

function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        
        {/* Auth Routes */}
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/otp" element={<OTP />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Admin Dashboard Routes (Nested in AdminLayout) */}
        <Route element={<AdminLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/products" element={<AdminProducts />} />
          <Route path="/admin/categories" element={<AdminCategories />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
          <Route path="/admin/customers" element={<AdminCustomers />} />
        </Route>

        {/* User Dashboard Routes */}
        <Route path="/user/dashboard" element={<UserDashboard />} />
      </Routes>
    </Router>
  );
}

export default AppRoutes;
