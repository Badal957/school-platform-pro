import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

const ProtectedRoute = ({ children, allowedRole }) => {
    const { user, loading } = useContext(AuthContext);
    const location = useLocation();

    // 1. If we are still checking the cookie, show a loading spinner (DO NOT redirect yet)
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-schoolBg">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-schoolPrimary"></div>
            </div>
        );
    }

    // 2. Finished loading, but no user found? Now we kick them to login.
    if (!user) {
        console.log("Access Denied: No user logged in.");
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // 3. User is logged in, but are they the right role? (e.g., Student trying to view Admin page)
    if (allowedRole && user.role !== allowedRole) {
        console.log(`Access Denied: User is ${user.role}, but page requires ${allowedRole}`);
        // Send them to their correct dashboard
        const routes = {
            'ADMIN': '/admin/dashboard',
            'TEACHER': '/teacher/dashboard',
            'STUDENT': '/student/dashboard',
            'PARENT': '/parent/dashboard'
        };
        return <Navigate to={routes[user.role] || '/'} replace />;
    }

    // 4. Passed all checks! Render the requested page.
    return children;
};

export default ProtectedRoute;