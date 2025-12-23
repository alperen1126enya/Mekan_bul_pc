import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const result = await window.electronAPI.getCurrentUser();
            if (result.success && result.data) {
                setUser(result.data);
            }
        } catch (error) {
            console.error('Auth check error:', error);
        } finally {
            setLoading(false);
        }
    };

    const login = async (email, password) => {
        try {
            const result = await window.electronAPI.login({ email, password });
            if (result.success && result.data) {
                setUser(result.data.user);
                return { success: true, error: null };
            }
            return { success: false, error: result.error || 'Giriş başarısız' };
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, error: 'Bir hata oluştu' };
        }
    };

    const register = async (username, email, password) => {
        try {
            const result = await window.electronAPI.register({ username, email, password });
            if (result.success) {
                return await login(email, password);
            }
            return { success: false, error: result.error || 'Kayıt başarısız' };
        } catch (error) {
            console.error('Register error:', error);
            return { success: false, error: 'Bir hata oluştu' };
        }
    };

    const logout = async () => {
        try {
            await window.electronAPI.logout();
            setUser(null);
        } catch (error) {
            console.error('Logout error:', error);
        }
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
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
