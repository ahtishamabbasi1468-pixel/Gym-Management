
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatSupport from './components/ChatSupport';
import { ToastProvider } from './components/NotificationToast';
import { AdminDataProvider } from './pages/Dashboard/AdminDataContext.jsx';

import { AuthProvider } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute';


import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Membership from './pages/Membership';
import Trainers from './pages/Trainers';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import Booking from './pages/Booking';
import Login from './pages/auth/Login.jsx';
import Signup from './pages/auth/Signup.jsx';
import LoginUser from './pages/auth/LoginUser.jsx';
import LoginTrainer from './pages/auth/LoginTrainer.jsx';
import LoginAdmin from './pages/auth/LoginAdmin.jsx';
import SignupUser from './pages/auth/SignupUser.jsx';
import SignupTrainer from './pages/auth/SignupTrainer.jsx';


import Dashboard from './pages/Dashboard/Dashboard';
import TrainerDashboard from './pages/Dashboard/TrainerDashboard';

import Profile from './pages/Dashboard/Profile';
import Workouts from './pages/Dashboard/Workouts';
import Diet from './pages/Dashboard/Diet';
import Progress from './pages/Dashboard/Progress';
import Attendance from './pages/Dashboard/Attendance';
import Payments from './pages/Dashboard/Payments';


import AdminDashboard from './pages/Admin/AdminDashboard';
import ManageUsers from './pages/Admin/ManageUsers';
import ManageTrainers from './pages/Admin/ManageTrainers';
import ManagePrograms from './pages/Admin/ManagePrograms';
import ManageMemberships from './pages/Admin/ManageMemberships';
import AdminPayments from './pages/Admin/Payments';
import Analytics from './pages/Admin/Analytics';

function Layout({ children }) {
  return (
    <div className='min-h-screen bg-[#0a0a0a] text-white'>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <ChatSupport />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <AdminDataProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Routes */}
              <Route path='/' element={<Layout><Home /></Layout>} />
              <Route path='/about' element={<Layout><About /></Layout>} />
              <Route path='/services' element={<Layout><Services /></Layout>} />
              <Route path='/membership' element={<Layout><Membership /></Layout>} />
              <Route path='/trainers' element={<Layout><Trainers /></Layout>} />
              <Route path='/gallery' element={<Layout><Gallery /></Layout>} />
              <Route path='/contact' element={<Layout><Contact /></Layout>} />
              <Route path='/blog' element={<Layout><Blog /></Layout>} />
              <Route path='/booking' element={<Layout><Booking /></Layout>} />
              <Route path='/login' element={<Login />} />
              <Route path='/signup' element={<Signup />} />

              {/* Auth (role-specific) */}
              <Route path='/login/user' element={<LoginUser />} />
              <Route path='/login/trainer' element={<LoginTrainer />} />
              <Route path='/login/admin' element={<LoginAdmin />} />

              <Route path='/signup/user' element={<SignupUser />} />
              <Route path='/signup/trainer' element={<SignupTrainer />} />

              {/* User Dashboard Routes */}
              <Route path='/dashboard/user' element={
                <ProtectedRoute allowedRoles={['user']}>
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path='/dashboard/user/profile' element={
                <ProtectedRoute allowedRoles={['user']}>
                  <Profile />
                </ProtectedRoute>
              } />
              <Route path='/dashboard/user/workouts' element={
                <ProtectedRoute allowedRoles={['user']}>
                  <Workouts />
                </ProtectedRoute>
              } />
              <Route path='/dashboard/user/diet' element={
                <ProtectedRoute allowedRoles={['user']}>
                  <Diet />
                </ProtectedRoute>
              } />
              <Route path='/dashboard/user/progress' element={
                <ProtectedRoute allowedRoles={['user']}>
                  <Progress />
                </ProtectedRoute>
              } />
              <Route path='/dashboard/user/attendance' element={
                <ProtectedRoute allowedRoles={['user']}>
                  <Attendance />
                </ProtectedRoute>
              } />
              <Route path='/dashboard/user/payments' element={
                <ProtectedRoute allowedRoles={['user']}>
                  <Payments />
                </ProtectedRoute>
              } />

              {/* Trainer Dashboard Routes */}
              <Route path='/dashboard/trainer' element={
                <ProtectedRoute allowedRoles={['trainer']}>
                  <TrainerDashboard />
                </ProtectedRoute>
              } />
              <Route path='/dashboard/trainer/profile' element={
                <ProtectedRoute allowedRoles={['trainer']}>
                  <Profile />
                </ProtectedRoute>
              } />
              <Route path='/dashboard/trainer/workouts' element={
                <ProtectedRoute allowedRoles={['trainer']}>
                  <Workouts />
                </ProtectedRoute>
              } />
              <Route path='/dashboard/trainer/diet' element={
                <ProtectedRoute allowedRoles={['trainer']}>
                  <Diet />
                </ProtectedRoute>
              } />
              <Route path='/dashboard/trainer/progress' element={
                <ProtectedRoute allowedRoles={['trainer']}>
                  <Progress />
                </ProtectedRoute>
              } />
              <Route path='/dashboard/trainer/attendance' element={
                <ProtectedRoute allowedRoles={['trainer']}>
                  <Attendance />
                </ProtectedRoute>
              } />
              <Route path='/dashboard/trainer/payments' element={
                <ProtectedRoute allowedRoles={['trainer']}>
                  <Payments />
                </ProtectedRoute>
              } />


              {/* Admin Routes */}
              <Route path='/admin' element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path='/admin/users' element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <ManageUsers />
                </ProtectedRoute>
              } />
              <Route path='/admin/trainers' element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <ManageTrainers />
                </ProtectedRoute>
              } />
              <Route path='/admin/programs' element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <ManagePrograms />
                </ProtectedRoute>
              } />
              <Route path='/admin/memberships' element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <ManageMemberships />
                </ProtectedRoute>
              } />
              <Route path='/admin/payments' element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminPayments />
                </ProtectedRoute>
              } />
              <Route path='/admin/analytics' element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <Analytics />
                </ProtectedRoute>
              } />
            </Routes>
          </BrowserRouter>
        </AdminDataProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
