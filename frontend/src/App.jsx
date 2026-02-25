import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import VendorDashboard from './pages/vendor/VendorDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import RoleBasedRoute from './components/RoleBasedRoute';
import UserOrders from './pages/UserOrders';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-light">
        
        
        <Navbar />
<main>

          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            {/* Protected Routes */}
            <Route path="/menu" element={
              <RoleBasedRoute allowedRoles={['USER', 'ADMIN', 'VENDOR']}>
                <Menu />
              </RoleBasedRoute>
            } />

            <Route path="/cart" element={
              <RoleBasedRoute allowedRoles={['USER', 'VENDOR']}>
                <Cart />
              </RoleBasedRoute>
            } />
            <Route path="/orders" element={
              <RoleBasedRoute allowedRoles={['USER', 'VENDOR']}>
                <UserOrders />
              </RoleBasedRoute>
            } />

            {/* Protected Vendor Route */}
            <Route path="/vendor" element={
              <RoleBasedRoute allowedRoles={['VENDOR']}>
                <VendorDashboard />
              </RoleBasedRoute>
            } />

            {/* Protected Admin Route */}
            <Route path="/admin" element={
              <RoleBasedRoute allowedRoles={['ADMIN']}>
                <AdminDashboard />
              </RoleBasedRoute>
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
