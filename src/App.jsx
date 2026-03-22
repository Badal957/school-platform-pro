// frontend/src/App.jsx
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Layouts & Components
import Navbar from './components/Navbar'; 
import DashboardLayout from './layouts/DashboardLayout'; 

// Public Pages
import Home from './pages/public/Home';
import Login from './pages/public/Login';
import About from './pages/public/About'; 
import Admissions from './pages/public/Admissions';
import Contact from './pages/public/Contact';

// Secure Dashboards
import StudentDashboard from './pages/student/Dashboard';
import TeacherDashboard from './pages/teacher/Dashboard';
import ParentDashboard from './pages/parent/Dashboard';
import AdminDashboard from './pages/admin/Dashboard';

function App() {
  return (
    <AuthProvider>
        <Router>
          <div className="min-h-screen bg-schoolBg font-sans flex flex-col">
            
            <Routes>
              {/* ==========================================
                  PUBLIC ROUTES (Uses the Smart Navbar)
              ========================================== */}
              <Route element={
                <>
                  <Navbar />
                  <main className="w-full flex-grow"><Outlet /></main>
                </>
              }>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/admissions" element={<Admissions />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />
              </Route>


              {/* ==========================================
                  SECURE ROUTES (Uses the Sidebar Layout)
              ========================================== */}
              <Route element={<DashboardLayout />}>
                
                <Route path="/student/dashboard" element={
                    <ProtectedRoute allowedRole="STUDENT">
                        <StudentDashboard />
                    </ProtectedRoute>
                } />
                
                <Route path="/teacher/dashboard" element={
                    <ProtectedRoute allowedRole="TEACHER">
                        <TeacherDashboard />
                    </ProtectedRoute>
                } />
                
                <Route path="/parent/dashboard" element={
                    <ProtectedRoute allowedRole="PARENT">
                        <ParentDashboard />
                    </ProtectedRoute>
                } />
                
                <Route path="/admin/dashboard" element={
                    <ProtectedRoute allowedRole="ADMIN">
                        <AdminDashboard />
                    </ProtectedRoute>
                } />
              
              </Route>

            </Routes>
            
          </div>
        </Router>
    </AuthProvider>
  );
}

export default App;