import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import SiteFooter from './components/SiteFooter';
import AuthProvider from './context/AuthProvider';
import useAuth from './context/useAuth';
import Admin from './pages/Admin';
import Booking from './pages/Booking';
import ClientDashboard from './pages/ClientDashboard';
import Contact from './pages/Contact';
import Home from './pages/Home';
import Login from './pages/Login';
import MyBookings from './pages/MyBookings';
import ProfileSettings from './pages/ProfileSettings';
import Register from './pages/Register';
import Rooms from './pages/Rooms';

const managementRoles = ['administrator', 'manager', 'receptionist'];

function ProtectedRoute({ children, adminOnly = false, clientOnly = false }) {
  const { user, loading } = useAuth();
  const role = user?.role?.trim();

  if (loading) {
    return <div className="page-state">Loading your account…</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !managementRoles.includes(role)) {
    return <Navigate to="/dashboard" replace />;
  }

  if (clientOnly && role !== 'client') {
    return <Navigate to={managementRoles.includes(role) ? '/admin' : '/dashboard'} replace />;
  }

  return children;
}

function RoleDashboard() {
  const { user } = useAuth();
  const role = user?.role?.trim();

  if (role === 'client') {
    return <ClientDashboard />;
  }

  if (managementRoles.includes(role)) {
    return <Navigate to="/admin" replace />;
  }

  return <Navigate to="/" replace />;
}

function AppRoutes() {
  const { pathname } = useLocation();
  const isAdminPage = pathname.startsWith('/admin');

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/profile-settings"
          element={<ProtectedRoute><ProfileSettings /></ProtectedRoute>}
        />
        <Route path="/dashboard" element={<ProtectedRoute><RoleDashboard /></ProtectedRoute>} />
        <Route
          path="/book/:roomId"
          element={<ProtectedRoute><Booking /></ProtectedRoute>}
        />
        <Route
          path="/my-bookings"
          element={<ProtectedRoute clientOnly><MyBookings /></ProtectedRoute>}
        />
        <Route
          path="/admin/*"
          element={<ProtectedRoute adminOnly><Admin /></ProtectedRoute>}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {!isAdminPage && <SiteFooter />}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
