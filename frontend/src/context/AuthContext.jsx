import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user');
        return savedUser ? JSON.parse(savedUser) : null;
    });
    const [isAuthenticated, setIsAuthenticated] = useState(!!user);

    useEffect(() => {
        if (user) {
            localStorage.setItem('user', JSON.stringify(user));
            setIsAuthenticated(true);
        } else {
            localStorage.removeItem('user');
            setIsAuthenticated(false);
        }
    }, [user]);

    const login = async (email, password) => {
        // TODO: Replace with actual API call
        // For now, mock authentication
        const mockUser = {
            id: 1,
            name: 'John Doe',
            email: email,
            token: 'mock-jwt-token'
        };

        setUser(mockUser);
        return mockUser;
    };

    const register = async (name, email, password) => {
        // TODO: Replace with actual API call
        const mockUser = {
            id: Date.now(),
            name: name,
            email: email,
            token: 'mock-jwt-token'
        };

        setUser(mockUser);
        return mockUser;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
    };

    const value = {
        user,
        isAuthenticated,
        login,
        register,
        logout
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
