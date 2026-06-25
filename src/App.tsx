/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Layout';
import PremiumLoadingScreen from './components/PremiumLoadingScreen';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Blogs from './pages/Blogs';
import BlogPost from './pages/BlogPost';
import Booking from './pages/Booking';
import BookInspection from './pages/BookInspection';
import Admin from './pages/Admin';
import AdminServicePricing from './pages/AdminServicePricing';
import AdminServices from './pages/AdminServices';
import AdminBlogs from './pages/AdminBlogs';
import MyBookings from './pages/MyBookings';
import AdminRoute from './components/AdminRoute';
import { StoreProvider } from './context/StoreContext';
import { AuthProvider } from './context/AuthContext';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <AuthProvider>
      <StoreProvider>
        <PremiumLoadingScreen />
        <BrowserRouter>
          <ScrollToTop />
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#333',
                color: '#fff',
                borderRadius: '8px',
                fontWeight: 'bold'
              },
              success: { style: { background: '#10B981' } },
              error: { style: { background: '#EF4444' } },
            }}
          />
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/about" element={<About />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/blogs/:id" element={<BlogPost />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/book" element={<Booking />} />
              <Route path="/book-inspection" element={<BookInspection />} />
              <Route path="/my-bookings" element={<MyBookings />} />
              <Route path="/admin" element={
                <AdminRoute>
                  <Admin />
                </AdminRoute>
              } />
              <Route path="/admin/service-pricing" element={
                <AdminRoute>
                  <AdminServicePricing />
                </AdminRoute>
              } />
              <Route path="/admin/services" element={
                <AdminRoute>
                  <AdminServices />
                </AdminRoute>
              } />
              <Route path="/admin/blogs" element={
                <AdminRoute>
                  <AdminBlogs />
                </AdminRoute>
              } />
            </Routes>
          </Layout>
        </BrowserRouter>
      </StoreProvider>
    </AuthProvider>
  );
}
