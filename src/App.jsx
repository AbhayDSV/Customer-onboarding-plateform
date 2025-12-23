import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { OnboardingProvider } from './context/OnboardingContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Welcome from './pages/Welcome';
import Registration from './pages/Registration';
import Login from './pages/Login';
import CompanyProfile from './pages/CompanyProfile';
import HiringRequirement from './pages/HiringRequirement';
import Proposal from './pages/Proposal';
import Agreement from './pages/Agreement';
import Compliance from './pages/Compliance';
import ProcessDocument from './pages/ProcessDocument';
import Activation from './pages/Activation';
import ClientDashboard from './pages/ClientDashboard';
import SalesDashboard from './pages/SalesDashboard';
import LegalDashboard from './pages/LegalDashboard';
import OperationsDashboard from './pages/OperationsDashboard';
import AdminDashboard from './pages/AdminDashboard';

// Styles
import './styles/global.css';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <OnboardingProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Welcome />} />
            <Route path="/register" element={<Registration />} />
            <Route path="/login" element={<Login />} />

            {/* Protected Client Routes - Onboarding Flow */}
            <Route
              path="/company-profile"
              element={
                <ProtectedRoute allowedRoles={['client']}>
                  <CompanyProfile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/hiring-requirement"
              element={
                <ProtectedRoute allowedRoles={['client']}>
                  <HiringRequirement />
                </ProtectedRoute>
              }
            />

            <Route
              path="/proposal"
              element={
                <ProtectedRoute allowedRoles={['client']}>
                  <Proposal />
                </ProtectedRoute>
              }
            />

            <Route
              path="/agreement"
              element={
                <ProtectedRoute allowedRoles={['client']}>
                  <Agreement />
                </ProtectedRoute>
              }
            />

            <Route
              path="/compliance"
              element={
                <ProtectedRoute allowedRoles={['client']}>
                  <Compliance />
                </ProtectedRoute>
              }
            />

            <Route
              path="/process-document"
              element={
                <ProtectedRoute allowedRoles={['client']}>
                  <ProcessDocument />
                </ProtectedRoute>
              }
            />

            <Route
              path="/activation"
              element={
                <ProtectedRoute allowedRoles={['client']}>
                  <Activation />
                </ProtectedRoute>
              }
            />

            <Route
              path="/client-dashboard"
              element={
                <ProtectedRoute allowedRoles={['client']}>
                  <ClientDashboard />
                </ProtectedRoute>
              }
            />

            {/* Internal Team Dashboards */}
            <Route
              path="/dashboard/sales"
              element={
                <ProtectedRoute allowedRoles={['sales', 'admin']}>
                  <SalesDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/dashboard/legal"
              element={
                <ProtectedRoute allowedRoles={['legal', 'admin']}>
                  <LegalDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/dashboard/operations"
              element={
                <ProtectedRoute allowedRoles={['operations', 'admin']}>
                  <OperationsDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/dashboard/admin"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            {/* Fallback Routes */}
            <Route path="/unauthorized" element={
              <div style={{ padding: '40px', textAlign: 'center' }}>
                <h1>Unauthorized</h1>
                <p>You don't have permission to access this page.</p>
                <a href="/login">Go to Login</a>
              </div>
            } />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </OnboardingProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
