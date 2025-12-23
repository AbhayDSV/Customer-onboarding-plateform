import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for existing session in localStorage
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password, role = 'client') => {
        // Mock authentication - in production, this would call an API
        const userData = {
            id: Date.now(),
            email,
            role,
            createdAt: new Date().toISOString()
        };

        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        return Promise.resolve(userData);
    };

    const register = (email, password, mobile) => {
        // Mock registration
        const userData = {
            id: Date.now(),
            email,
            mobile,
            role: 'client',
            createdAt: new Date().toISOString()
        };

        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        return Promise.resolve(userData);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        localStorage.removeItem('onboardingData');
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
