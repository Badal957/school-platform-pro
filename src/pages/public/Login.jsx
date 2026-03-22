// frontend/src/pages/public/Login.jsx
import { useState, useContext } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext'; // <-- Import the context

const Login = () => {
    // 1. Pull the global login function and user state from our Context
    const { login, user } = useContext(AuthContext); 
    
    const [role, setRole] = useState('STUDENT');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    // 2. SMART REDIRECT: If the context already has a user, bounce them to the dashboard instantly!
    if (user) {
        const dashboardRoutes = {
            'ADMIN': '/admin/dashboard',
            'TEACHER': '/teacher/dashboard',
            'STUDENT': '/student/dashboard',
            'PARENT': '/parent/dashboard'
        };
        return <Navigate to={dashboardRoutes[user.role] || '/'} replace />;
    }

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            // 3. Use the Context's login function! (This updates the global state for the Navbar)
            const actualRole = await login(email, password);
            
            console.log("✅ Success! Context updated. Navigating to dashboard...");
            
            // Route to the correct dashboard based on the database response
            if (actualRole === 'STUDENT') navigate('/student/dashboard');
            if (actualRole === 'PARENT') navigate('/parent/dashboard');
            if (actualRole === 'TEACHER') navigate('/teacher/dashboard');
            if (actualRole === 'ADMIN') navigate('/admin/dashboard');

        } catch (err) {
            console.error("Login failed:", err);
            // Display the exact error message sent from our backend
            setError(err.response?.data?.message || 'Invalid credentials or server error.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[85vh] flex items-center justify-center bg-schoolBg py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full bg-white rounded-lg shadow-xl border-t-8 border-schoolPrimary p-8">
                
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-serif font-bold text-schoolPrimary">Portal Login</h2>
                    <p className="text-sm text-schoolText mt-2">Access your secure SVM dashboard</p>
                </div>

                {/* Error Alert Box */}
                {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-3 mb-6 text-sm font-medium">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-6">
                    
                    {/* Role Selection */}
                    <div>
                        <label className="block text-sm font-medium text-schoolText mb-1">Select User Type</label>
                        <select 
                            value={role} 
                            onChange={(e) => setRole(e.target.value)}
                            className="w-full border border-gray-300 rounded-md px-4 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-schoolPrimary"
                        >
                            <option value="STUDENT">Student</option>
                            <option value="PARENT">Parent</option>
                            <option value="TEACHER">Teacher / Staff</option>
                            <option value="ADMIN">Administrator</option>
                        </select>
                    </div>

                    {/* Email Input */}
                    <div>
                        <label className="block text-sm font-medium text-schoolText mb-1">Registered Email</label>
                        <input 
                            type="email" 
                            required 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-schoolPrimary"
                        />
                    </div>

                    {/* Password Input */}
                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <label className="block text-sm font-medium text-schoolText">Password</label>
                            <a href="#" className="text-xs text-schoolPrimary hover:underline font-medium">Forgot Password?</a>
                        </div>
                        <input 
                            type="password" 
                            required 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-schoolPrimary"
                        />
                    </div>

                    {/* Submit Button */}
                    <button 
                        type="submit" 
                        disabled={isLoading}
                        className={`w-full text-white font-bold py-3 px-4 rounded-md transition shadow-md ${isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-schoolPrimary hover:bg-blue-900'}`}
                    >
                        {isLoading ? 'Verifying...' : 'Secure Login'}
                    </button>
                </form>

            </div>
        </div>
    );
};

export default Login;