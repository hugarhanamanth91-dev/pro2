import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import DashboardLayout from './components/layout/DashboardLayout';
import StudentDashboard from './pages/dashboard/StudentDashboard';
import StaffDashboard from './pages/dashboard/StaffDashboard';
import AdminDashboard from './pages/dashboard/AdminDashboard';
import { ROLES } from './utils/mockData';
import './App.css';

const RoleBasedDashboard = () => {
  const { user } = useAuth();

  if (user?.role === ROLES.ADMIN) return <AdminDashboard />;
  if (user?.role === ROLES.STAFF) return <StaffDashboard />;
  return <StudentDashboard />;
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />

            {/* Protected Dashboard Routes */}
            <Route path="/dashboard" element={<DashboardLayout />}>
               <Route index element={<RoleBasedDashboard />} />
               <Route path="new" element={<StudentDashboard activeTab="new" />} />
               <Route path="my-complaints" element={<StudentDashboard activeTab="list" />} />
               <Route path="assigned" element={<StaffDashboard activeTab="assigned" />} />
               <Route path="all" element={<AdminDashboard activeTab="all" />} />
               <Route path="users" element={<AdminDashboard activeTab="users" />} />
               <Route path="analytics" element={<AdminDashboard activeTab="analytics" />} />
            </Route>

            {/* Redirects */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
