// frontend/src/components/Navbar.jsx
import React, { useState, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, BookOpen } from 'lucide-react';
import { AuthContext } from '../contexts/AuthContext';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    
    // Pull the user from our AuthContext
    const { user } = useContext(AuthContext);

    // Helper to determine active links
    const isActive = (path) => location.pathname === path;

    // Helper to route the dashboard button based on role
    const getDashboardLink = () => {
        if (!user) return '/login';
        const routes = {
            'ADMIN': '/admin/dashboard',
            'TEACHER': '/teacher/dashboard',
            'STUDENT': '/student/dashboard',
            'PARENT': '/parent/dashboard'
        };
        return routes[user.role] || '/';
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Admissions', path: '/admissions' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    
                    {/* 1. Logo Section */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 bg-schoolPrimary text-white rounded-lg flex items-center justify-center font-serif font-bold text-xl group-hover:bg-schoolSecondary transition-colors shadow-sm">
                            <BookOpen size={24} />
                        </div>
                        <div>
                            <h1 className="font-serif font-bold text-schoolPrimary text-lg leading-tight tracking-wide">
                                SARASWATI
                            </h1>
                            <p className="text-[10px] text-schoolSecondary font-bold tracking-widest uppercase">
                                Vidya Mandir
                            </p>
                        </div>
                    </Link>

                    {/* 2. Desktop Navigation Links */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link 
                                key={link.name} 
                                to={link.path}
                                className={`text-sm font-bold transition-colors ${isActive(link.path) ? 'text-schoolSecondary' : 'text-schoolPrimary hover:text-schoolSecondary'}`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* 3. Smart Authentication Button (Desktop) */}
                    <div className="hidden md:flex items-center">
                        {user ? (
                            <Link 
                                to={getDashboardLink()} 
                                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-lg font-bold transition-all duration-300 shadow-md transform hover:-translate-y-0.5 flex items-center gap-2 text-sm"
                            >
                                <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                                Go to Dashboard
                            </Link>
                        ) : (
                            <Link 
                                to="/login" 
                                className="bg-schoolPrimary hover:bg-blue-900 text-white px-6 py-2.5 rounded-lg font-bold transition-all duration-300 shadow-md transform hover:-translate-y-0.5 text-sm"
                            >
                                Portal Login
                            </Link>
                        )}
                    </div>

                    {/* 4. Mobile Menu Toggle */}
                    <div className="md:hidden flex items-center">
                        <button 
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-schoolPrimary hover:text-schoolSecondary transition-colors"
                        >
                            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>

                </div>
            </div>

            {/* 5. Mobile Dropdown Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl">
                    <div className="px-4 pt-2 pb-6 space-y-1">
                        {navLinks.map((link) => (
                            <Link 
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`block px-3 py-3 rounded-md text-base font-bold ${isActive(link.path) ? 'text-schoolSecondary bg-yellow-50' : 'text-schoolPrimary hover:bg-gray-50'}`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        
                        {/* Mobile Auth Button */}
                        <div className="pt-4 mt-2 border-t border-gray-100">
                            {user ? (
                                <Link 
                                    to={getDashboardLink()}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="w-full flex justify-center items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg font-bold shadow-sm"
                                >
                                    Go to Dashboard
                                </Link>
                            ) : (
                                <Link 
                                    to="/login"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="w-full block text-center bg-schoolPrimary hover:bg-blue-900 text-white px-4 py-3 rounded-lg font-bold shadow-sm"
                                >
                                    Portal Login
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;