import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import TitleBar from './components/TitleBar';
import Sidebar from './components/Sidebar';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PreferencesPage from './pages/PreferencesPage';
import MekanListPage from './pages/MekanListPage';
import MekanlarPage from './pages/MekanlarPage';
import MekanDetailPage from './pages/MekanDetailPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import FavoritesPage from './pages/FavoritesPage';

function ProtectedRoute({ children }) {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="flex-1 flex items-center justify-center bg-primary-900">
                <div className="w-12 h-12 border-4 border-accent-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

function PublicRoute({ children }) {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="flex-1 flex items-center justify-center bg-primary-900">
                <div className="w-12 h-12 border-4 border-accent-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (user) {
        return <Navigate to="/preferences" replace />;
    }

    return children;
}

function MainLayout({ children }) {
    return (
        <div className="flex flex-1 overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto p-6 bg-primary-900">
                {children}
            </main>
        </div>
    );
}

function AppContent() {
    const { user } = useAuth();

    return (
        <div className="flex flex-col h-screen bg-primary-900">
            <TitleBar />
            <Routes>
                <Route
                    path="/login"
                    element={
                        <PublicRoute>
                            <LoginPage />
                        </PublicRoute>
                    }
                />
                <Route
                    path="/register"
                    element={
                        <PublicRoute>
                            <RegisterPage />
                        </PublicRoute>
                    }
                />
                <Route
                    path="/preferences"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <PreferencesPage />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/mekanlar"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <MekanlarPage />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/mekanlar/filtered"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <MekanListPage />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/mekan/:id"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <MekanDetailPage />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/favorites"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <FavoritesPage />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <ProfilePage />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/settings"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <SettingsPage />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="*"
                    element={<Navigate to={user ? "/preferences" : "/login"} replace />}
                />
            </Routes>
        </div>
    );
}

function App() {
    return (
        <Router>
            <AuthProvider>
                <AppContent />
            </AuthProvider>
        </Router>
    );
}

export default App;
