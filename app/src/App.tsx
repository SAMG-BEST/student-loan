import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from '@/context/AppContext'
import { Toaster } from '@/components/ui/sonner'

// Pages
import Layout from '@/components/Layout'
import HomePage from '@/pages/HomePage'
import AboutPage from '@/pages/AboutPage'
import SchoolsPage from '@/pages/SchoolsPage'
import ApplyPage from '@/pages/ApplyPage'
import TrackPage from '@/pages/TrackPage'
import GuidelinesPage from '@/pages/GuidelinesPage'
import ContactPage from '@/pages/ContactPage'
import LoginPage from '@/pages/LoginPage'
import RegisterPage from '@/pages/RegisterPage'
import DashboardPage from '@/pages/DashboardPage'
import AppointmentsPage from '@/pages/AppointmentsPage'
import NotificationsPage from '@/pages/NotificationsPage'
import AdminDashboard from '@/pages/AdminDashboard'

// Protected Route Component
function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode; allowedRoles?: string[] }) {
  const { isAuthenticated, user } = useApp()
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  
  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />
  }
  
  return <>{children}</>
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="schools" element={<SchoolsPage />} />
        <Route path="apply" element={
          <ProtectedRoute allowedRoles={['student']}>
            <ApplyPage />
          </ProtectedRoute>
        } />
        <Route path="track" element={
          <ProtectedRoute allowedRoles={['student']}>
            <TrackPage />
          </ProtectedRoute>
        } />
        <Route path="guidelines" element={<GuidelinesPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="appointments" element={
          <ProtectedRoute allowedRoles={['student']}>
            <AppointmentsPage />
          </ProtectedRoute>
        } />
        <Route path="notifications" element={
          <ProtectedRoute>
            <NotificationsPage />
          </ProtectedRoute>
        } />
        <Route path="dashboard" element={
          <ProtectedRoute allowedRoles={['student']}>
            <DashboardPage />
          </ProtectedRoute>
        } />
        <Route path="admin" element={
          <ProtectedRoute allowedRoles={['admin', 'loan_officer']}>
            <AdminDashboard />
          </ProtectedRoute>
        } />
      </Route>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
    </Routes>
  )
}

function App() {
  return (
    <AppProvider>
      <Router>
        <AppRoutes />
        <Toaster position="top-right" />
      </Router>
    </AppProvider>
  )
}

export default App
