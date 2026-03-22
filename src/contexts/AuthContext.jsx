import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

// CRUCIAL: Force Axios to send the secure cookie on every request
axios.defaults.withCredentials = true;

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // Starts true so we don't kick users out instantly

  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/auth/me');
        setUser(response.data.user);
      } catch (error) {
        setUser(null); // Cookie is missing or expired
      } finally {
        setLoading(false); // Done checking!
      }
    };
    checkAuthStatus();
  }, []);

  const login = async (email, password) => {
    // We strictly only send email and password (removed the role requirement from the request body)
    const response = await axios.post('http://localhost:5000/api/auth/login', { email, password });
    
    // Set the user in global state
    const loggedInUser = response.data.user;
    setUser(loggedInUser);
    
    // Return the role so Login.jsx knows where to redirect
    return loggedInUser.role; 
  };

  const logout = async () => {
    await axios.post('http://localhost:5000/api/auth/logout');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};