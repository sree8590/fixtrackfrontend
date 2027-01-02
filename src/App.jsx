import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { AuthProvider, useAuth } from './context/AuthContext';

// Authentication
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Customer pages
import CustomerDashboard from './pages/customer/CustomerDashboard';
import MyRepairs from './pages/customer/MyRepairs';
import RepairHistory from './pages/customer/RepairHistory';
import MyProducts from './pages/customer/MyProducts';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageRepairs from './pages/admin/ManageRepairs';
import ManageUsers from './pages/admin/ManageUsers';

// Technician pages
import TechnicianDashboard from './pages/technician/TechnicianDashboard';
import TechnicianRepairs from './pages/technician/TechnicianRepairs';
import TechnicianRepairHistory from './pages/technician/TechnicianRepairHistory';
import TechnicianRepairDetails from './pages/technician/TechnicianRepairDetails';

// Layouts
import CustomerLayout from './components/layout/CustomerLayout';
import AdminLayout from './components/layout/AdminLayout';
import TechnicianLayout from './components/layout/TechnicianLayout';

// Protected Route
function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// Application Routes
function AppRoutes() {
  return (
    <Routes>

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Customer Routes */}
      <Route
        path="/customer"
        element={
          <ProtectedRoute allowedRoles={['CUSTOMER']}>
            <CustomerLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<CustomerDashboard />} />

        <Route
          path="products"
          element={<MyProducts />}
        />

        <Route
          path="repairs"
          element={<MyRepairs />}
        />

        <Route
          path="repairs/:repairId/history"
          element={<RepairHistory />}
        />
      </Route>

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />

        <Route
          path="repairs"
          element={<ManageRepairs />}
        />

        <Route
          path="users"
          element={<ManageUsers />}
        />
      </Route>

      {/* Technician Routes */}
      <Route
        path="/technician"
        element={
          <ProtectedRoute allowedRoles={['TECHNICIAN']}>
            <TechnicianLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<TechnicianDashboard />} />

        <Route
          path="repairs"
          element={<TechnicianRepairs />}
        />
        <Route
          path="repairs/:repairId"
          element={<TechnicianRepairDetails />}
        />

        <Route
          path="repairs/:repairId/history"
          element={<TechnicianRepairHistory />}
        />
      </Route>

      {/* Default Route */}
      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />

    </Routes>
  );
}

// Main App
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;