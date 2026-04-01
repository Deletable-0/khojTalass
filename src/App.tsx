/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { Toaster } from 'sonner';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { AuthProvider } from './contexts/AuthContext';
import { ErrorBoundary } from './components/ErrorBoundary';

import ScrollToTop from './components/ScrollToTop';

const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const ReportLost = lazy(() => import('./pages/ReportLost'));
const ReportFound = lazy(() => import('./pages/ReportFound'));
const EditItem = lazy(() => import('./pages/EditItem'));
const Browse = lazy(() => import('./pages/Browse'));
const ItemDetails = lazy(() => import('./pages/ItemDetails'));
const UserPanel = lazy(() => import('./pages/UserPanel'));
const NotificationsPage = lazy(() => import('./pages/NotificationsPage'));
const MatchDetailPage = lazy(() => import('./pages/MatchDetailPage'));

const AdminLayout = lazy(() => import('./layouts/AdminLayout'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const ReviewQueuePage = lazy(() => import('./pages/admin/ReviewQueuePage'));
const ApprovedItemsPage = lazy(() => import('./pages/admin/ApprovedItemsPage'));
const RejectedItemsPage = lazy(() => import('./pages/admin/RejectedItemsPage'));
const AdminUsersPage = lazy(() => import('./pages/admin/AdminUsersPage'));
const AdminItemDetailPage = lazy(() => import('./pages/admin/AdminItemDetailPage'));

const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const CookiePolicy = lazy(() => import('./pages/CookiePolicy'));
const FAQ = lazy(() => import('./pages/FAQ'));
const AboutUs = lazy(() => import('./pages/AboutUs'));

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <ScrollToTop />
          <Toaster position="top-right" />
          <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
            <Routes>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="pending" element={<ReviewQueuePage />} />
                <Route path="approved" element={<ApprovedItemsPage />} />
                <Route path="rejected" element={<RejectedItemsPage />} />
                <Route path="users" element={<AdminUsersPage />} />
                <Route path="items/:id" element={<AdminItemDetailPage />} />
              </Route>

              <Route
                path="/*"
                element={
                  <div className="min-h-screen bg-gray-50 flex flex-col">
                    <Navbar />
                    <main className="flex-grow">
                      <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/report-lost" element={<ReportLost />} />
                        <Route path="/report-found" element={<ReportFound />} />
                        <Route path="/edit-item/:id" element={<EditItem />} />
                        <Route path="/item/:id" element={<ItemDetails />} />
                        <Route path="/browse" element={<Browse />} />
                        <Route path="/user" element={<UserPanel />} />
                        <Route path="/profile" element={<Navigate to="/user" replace />} />
                        <Route path="/notifications" element={<NotificationsPage />} />
                        <Route path="/matches/:id" element={<MatchDetailPage />} />
                        <Route path="/terms" element={<TermsOfService />} />
                        <Route path="/privacy" element={<PrivacyPolicy />} />
                        <Route path="/cookies" element={<CookiePolicy />} />
                        <Route path="/faq" element={<FAQ />} />
                        <Route path="/about" element={<AboutUs />} />
                      </Routes>
                    </main>
                    <Footer />
                  </div>
                }
              />
            </Routes>
          </Suspense>
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
}

