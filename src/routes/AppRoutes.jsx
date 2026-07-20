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
import AdminDashboard from '../pages/admin/Dashboard/AdminDashboard';
import AdminProducts from '../pages/admin/Products/AdminProducts';
import AdminCategories from '../pages/admin/Categories/AdminCategories';
import AdminOrders from '../pages/admin/Orders/AdminOrders';
import AdminCustomers from '../pages/admin/Customers/AdminCustomers';
import AdminCoupons from '../pages/admin/Coupons';
import AdminFAQManager from '../pages/admin/FAQManager';
import AdminLayout from '../layouts/AdminLayout/AdminLayout';
import UserLayout from '../layouts/UserLayout';
import UserDashboard from '../pages/user/Dashboard/UserDashboard';
import UserProducts from '../pages/user/Products';
import UserProductDetails from '../pages/user/ProductDetails';
import UserCart from '../pages/user/Cart';
import UserContactUs from '../pages/user/ContactUs';
import UserFAQ from '../pages/user/FAQ';
import UserApplicationForm from '../pages/user/ApplicationForm';
import UserEnquiryForm from '../pages/user/EnquiryForm';
import UserPrivacyPolicy from '../pages/user/PrivacyPolicy';
import UserTermsConditions from '../pages/user/TermsConditions';
import UserProfile from '../pages/user/Profile';
import UserSettings from '../pages/user/Settings';
import UserOrders from '../pages/user/Orders';
import UserGiftStudio from '../pages/user/GiftStudio';
import UserMixologyLab from '../pages/user/MixologyLab';
import UserGroomingCabinet from '../pages/user/GroomingCabinet';
import UserSubscriptions from '../pages/user/Subscriptions';
import UserARScanner from '../pages/user/ARScanner';
import UserProgressJournal from '../pages/user/ProgressJournal';
import UserGlossary from '../pages/user/Glossary';
import UserB2BWholesale from '../pages/user/B2BWholesale';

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
          <Route path="/admin/coupons" element={<AdminCoupons />} />
          <Route path="/admin/faq" element={<AdminFAQManager />} />
        </Route>

        {/* User Workspace Routes (Nested in UserLayout) */}
        <Route element={<UserLayout />}>
          <Route path="/user/dashboard" element={<UserDashboard />} />
          <Route path="/user/products" element={<UserProducts />} />
          <Route path="/user/product/:id" element={<UserProductDetails />} />
          <Route path="/user/cart" element={<UserCart />} />
          <Route path="/user/contact" element={<UserContactUs />} />
          <Route path="/user/faq" element={<UserFAQ />} />
          <Route path="/user/apply" element={<UserApplicationForm />} />
          <Route path="/user/enquire" element={<UserEnquiryForm />} />
          <Route path="/user/privacy" element={<UserPrivacyPolicy />} />
          <Route path="/user/terms" element={<UserTermsConditions />} />
          <Route path="/user/profile" element={<UserProfile />} />
          <Route path="/user/settings" element={<UserSettings />} />
          <Route path="/user/orders" element={<UserOrders />} />
          <Route path="/user/gift-studio" element={<UserGiftStudio />} />
          <Route path="/user/mixology" element={<UserMixologyLab />} />
          <Route path="/user/cabinet" element={<UserGroomingCabinet />} />
          <Route path="/user/subscriptions" element={<UserSubscriptions />} />
          <Route path="/user/ar-scanner" element={<UserARScanner />} />
          <Route path="/user/journal" element={<UserProgressJournal />} />
          <Route path="/user/glossary" element={<UserGlossary />} />
          <Route path="/user/wholesale" element={<UserB2BWholesale />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default AppRoutes;
