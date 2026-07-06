import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Dashboard from '../pages/Dashboard';
import ProductList from '../pages/products/ProductList';
import ProductCreate from '../pages/products/ProductCreate';
import ProductEdit from '../pages/products/ProductEdit';
import BulkImport from '../pages/products/BulkImport';
import CategoryList from '../pages/categories/CategoryList';
import CategoryCreate from '../pages/categories/CategoryCreate';
import CategoryEdit from '../pages/categories/CategoryEdit';
import OrderList from '../pages/orders/OrderList';
import OrderDetail from '../pages/orders/OrderDetail';
import UserList from '../pages/users/UserList';
import ReviewList from '../pages/reviews/ReviewList';
import Login from '../pages/Login';
import ForgotPassword from '../pages/ForgotPassword';
import VerifyOtp from '../pages/VerifyOtp';
import ResetPassword from '../pages/ResetPassword';
import Profile from '../pages/Profile';
import Notifications from '../pages/Notifications';

// Helper protection wrapper
const ProtectedRoute = ({ children }) => {
  const isAuth = localStorage.getItem('divyagems_admin_auth') === 'true';
  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default function AdminRoutes() {
  return (
    <Routes>
      {/* Unprotected Auth Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/verify-otp" element={<VerifyOtp />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* Protected Admin Routes */}
      <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/products" element={<ProtectedRoute><ProductList /></ProtectedRoute>} />
      <Route path="/products/create" element={<ProtectedRoute><ProductCreate /></ProtectedRoute>} />
      <Route path="/products/import" element={<ProtectedRoute><BulkImport /></ProtectedRoute>} />
      <Route path="/products/:id/edit" element={<ProtectedRoute><ProductEdit /></ProtectedRoute>} />
      <Route path="/categories" element={<ProtectedRoute><CategoryList /></ProtectedRoute>} />
      <Route path="/categories/create" element={<ProtectedRoute><CategoryCreate /></ProtectedRoute>} />
      <Route path="/categories/:id/edit" element={<ProtectedRoute><CategoryEdit /></ProtectedRoute>} />
      <Route path="/orders" element={<ProtectedRoute><OrderList /></ProtectedRoute>} />
      <Route path="/orders/:id" element={<ProtectedRoute><OrderDetail /></ProtectedRoute>} />
      <Route path="/users" element={<ProtectedRoute><UserList /></ProtectedRoute>} />
      <Route path="/reviews" element={<ProtectedRoute><ReviewList /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
      
      {/* Fallback routes */}
      <Route 
        path="*" 
        element={
          <div className="p-8 text-center text-gray-500 font-medium">
            Section coming soon
          </div>
        } 
      />
    </Routes>
  );
}
