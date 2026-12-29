
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/auth/Login';
import CustomerDashboard from './pages/customer/CustomerDashboard';
import MyRepairs from './pages/customer/MyRepairs';
import RepairHistory from './pages/customer/RepairHistory';
import CustomerLayout from './components/layout/CustomerLayout';
import MyProducts from './pages/customer/MyProducts';
import AdminLayout from './components/layout/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageRepairs from './pages/admin/ManageRepairs';
import ManageUsers from './pages/admin/ManageUsers';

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

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<h2>Register Page</h2>} />

      <Route
        path="/customer"
        element={
          <ProtectedRoute allowedRoles={['CUSTOMER']}>
            <CustomerLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<CustomerDashboard />} />
        <Route path="products" element={<MyProducts />} />
        <Route path="repairs" element={<MyRepairs />} />
        <Route
          path="repairs/:repairId/history"
          element={<RepairHistory />}
        />
      </Route>

      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="repairs" element={<ManageRepairs />} />
        <Route path="users" element={<ManageUsers />} />
      </Route>

      <Route
        path="/technician"
        element={
          <ProtectedRoute allowedRoles={['TECHNICIAN']}>
            <h2>Technician Dashboard</h2>
          </ProtectedRoute>
        }
      />


      <Route
        path="/customer/repairs/:repairId/history"
        element={
          <ProtectedRoute allowedRoles={['CUSTOMER']}>
            <RepairHistory />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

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
