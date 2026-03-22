// frontend/src/layouts/DashboardLayout.jsx
import React, { useState, useContext } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'; // Added useNavigate
import { 
    LayoutDashboard, CalendarCheck, Clock, FileText, 
    CreditCard, LogOut, Menu, Bell, X 
} from 'lucide-react';
import { AuthContext } from '../contexts/AuthContext'; // Imported the AuthContext

const DashboardLayout = () => {
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate(); // For redirecting after logout
    
    // Pull the logout function and user data from Context
    const { logout, user } = useContext(AuthContext);

    // Helper to style active links
    const isActive = (path) => location.pathname === path;

    // The actual logout execution
    const handleLogout = async () => {
        try {
            await logout(); // Clears the backend cookie and React state
            navigate('/login'); // Sends you back to the login page
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    const navLinks = [
        { name: 'Dashboard', path: '/student/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'Attendance', path: '/student/attendance', icon: <CalendarCheck size={20} /> },
        { name: 'Timetable', path: '/student/timetable', icon: <Clock size={20} /> },
        { name: 'Exam & Marks', path: '/student/marks', icon: <FileText size={20} /> },
        { name: 'Fee Status', path: '/student/fees', icon: <CreditCard size={20} /> },
    ];

    return (
        <div className="flex h-screen bg-schoolBg font-sans overflow-hidden">
            
            {/* 1. Mobile Sidebar Overlay */}
            {isMobileSidebarOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity"
                    onClick={() => setIsMobileSidebarOpen(false)}
                ></div>
            )}

            {/* 2. Sidebar */}
            <aside className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-schoolPrimary text-white flex flex-col shadow-2xl transform transition-transform duration-300 ease-in-out ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
                
                {/* Sidebar Header */}
                <div className="h-20 border-b border-white/10 flex items-center justify-between px-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white text-schoolPrimary rounded-xl flex items-center justify-center font-bold text-xl font-serif shadow-inner">
                            SVM
                        </div>
                        <div>
                            <h2 className="font-bold tracking-wider text-sm">PORTAL</h2>
                            <p className="text-[10px] text-blue-300 font-medium tracking-widest uppercase">
                                {user?.role || 'User'} Panel
                            </p>
                        </div>
                    </div>
                    <button className="md:hidden text-blue-200 hover:text-white" onClick={() => setIsMobileSidebarOpen(false)}>
                        <X size={24} />
                    </button>
                </div>

                {/* Sidebar Navigation */}
                <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
                    {navLinks.map((link) => (
                        <Link 
                            key={link.name}
                            to={link.path} 
                            onClick={() => setIsMobileSidebarOpen(false)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                                isActive(link.path) 
                                ? 'bg-schoolSecondary text-white shadow-md font-bold' 
                                : 'text-blue-100 hover:bg-white/10'
                            }`}
                        >
                            {link.icon}
                            <span className="text-sm">{link.name}</span>
                        </Link>
                    ))}
                </nav>

                {/* Sidebar Footer (THE FIXED LOGOUT BUTTON) */}
                <div className="p-4 border-t border-white/10">
                    <button 
                        onClick={handleLogout} 
                        className="w-full flex items-center justify-center gap-2 bg-red-500/10 text-red-300 hover:bg-red-500 hover:text-white py-3 rounded-xl transition-colors text-sm font-bold"
                    >
                        <LogOut size={18} /> Logout
                    </button>
                </div>
            </aside>

            {/* 3. Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                
                {/* Top Header */}
                <header className="h-20 bg-white shadow-sm border-b border-gray-100 flex items-center justify-between px-4 md:px-8 z-10 shrink-0">
                    
                    <div className="flex items-center gap-4">
                        <button 
                            className="md:hidden p-2 text-schoolText hover:text-schoolPrimary bg-gray-50 rounded-lg"
                            onClick={() => setIsMobileSidebarOpen(true)}
                        >
                            <Menu size={24} />
                        </button>
                        <div className="hidden md:flex flex-col">
                            <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Academic Session</span>
                            <span className="text-sm font-bold text-schoolPrimary">2025-2026</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 md:gap-6">
                        <button className="relative p-2 text-schoolText hover:text-schoolPrimary transition-colors">
                            <Bell size={22} />
                            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        
                        <div className="h-8 w-px bg-gray-200 hidden md:block"></div>

                        {/* Updated to dynamically pull email prefix for the avatar initials if needed, but keeping it simple for now */}
                        <div className="flex items-center gap-3 cursor-pointer group">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold text-schoolPrimary group-hover:text-schoolSecondary transition-colors">
                                    My Account
                                </p>
                                <p className="text-xs text-gray-500 capitalize">{user?.role?.toLowerCase()}</p>
                            </div>
                            <div className="w-10 h-10 bg-blue-50 text-schoolPrimary rounded-full flex items-center justify-center font-bold border border-blue-100 group-hover:border-schoolSecondary transition-colors">
                                {user?.email?.charAt(0).toUpperCase() || 'U'}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dynamic Page Content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-schoolBg p-4 md:p-8">
                    <Outlet /> 
                </main>

            </div>
        </div>
    );
};

export default DashboardLayout;