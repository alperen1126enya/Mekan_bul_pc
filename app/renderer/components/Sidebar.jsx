import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    Heart,
    User,
    Settings,
    LogOut,
    MapPin,
    Clock,
    ChevronLeft,
    ChevronRight,
    Compass,
    UtensilsCrossed
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);
    const [recentViews, setRecentViews] = useState([]);
    const { user, logout } = useAuth();
    const location = useLocation();

    useEffect(() => {
        loadRecentViews();
    }, [location.pathname]);

    const loadRecentViews = async () => {
        try {
            const result = await window.electronAPI.getRecentViews(5);
            if (result.success) {
                setRecentViews(result.data || []);
            }
        } catch (error) {
            console.error('Error loading recent views:', error);
        }
    };

    const handleLogout = async () => {
        await logout();
    };

    const navItems = [
        { to: '/preferences', icon: Compass, label: 'Keşfet' },
        { to: '/mekanlar', icon: UtensilsCrossed, label: 'Mekanlar' },
        { to: '/favorites', icon: Heart, label: 'Favoriler' },
        { to: '/profile', icon: User, label: 'Profil' },
        { to: '/settings', icon: Settings, label: 'Ayarlar' },
    ];

    return (
        <motion.aside
            initial={false}
            animate={{ width: collapsed ? 72 : 260 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="h-full bg-primary-900/50 border-r border-accent-500/10 flex flex-col relative"
        >
            <button
                onClick={() => setCollapsed(!collapsed)}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 w-6 h-6 bg-primary-800 border border-accent-500/20 rounded-full flex items-center justify-center text-primary-400 hover:text-primary-200 hover:bg-accent-500 transition-colors"
            >
                {collapsed ? (
                    <ChevronRight className="w-4 h-4" />
                ) : (
                    <ChevronLeft className="w-4 h-4" />
                )}
            </button>

            <div className={`p-4 border-b border-accent-500/10 ${collapsed ? 'px-3' : ''}`}>
                <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-semibold">
                            {user?.username?.charAt(0).toUpperCase() || 'U'}
                        </span>
                    </div>
                    <AnimatePresence>
                        {!collapsed && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="overflow-hidden"
                            >
                                <p className="font-medium text-primary-100 truncate">{user?.username || 'Kullanıcı'}</p>
                                <p className="text-xs text-primary-400 truncate">{user?.email || ''}</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            <nav className="flex-1 p-2 overflow-y-auto">
                <ul className="space-y-1">
                    {navItems.map((item) => (
                        <li key={item.to}>
                            <NavLink
                                to={item.to}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${collapsed ? 'justify-center' : ''
                                    } ${isActive
                                        ? 'bg-accent-500/20 text-accent-400'
                                        : 'text-primary-400 hover:bg-primary-800 hover:text-primary-200'
                                    }`
                                }
                                title={collapsed ? item.label : undefined}
                            >
                                <item.icon className="w-5 h-5 flex-shrink-0" />
                                <AnimatePresence>
                                    {!collapsed && (
                                        <motion.span
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="font-medium"
                                        >
                                            {item.label}
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </NavLink>
                        </li>
                    ))}
                </ul>

                {!collapsed && recentViews.length > 0 && (
                    <div className="mt-6">
                        <div className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-primary-500 uppercase tracking-wider">
                            <Clock className="w-4 h-4" />
                            <span>Son Bakılanlar</span>
                        </div>
                        <ul className="space-y-1">
                            {recentViews.slice(0, 5).map((mekan) => (
                                <li key={mekan.id}>
                                    <NavLink
                                        to={`/mekan/${mekan.id}`}
                                        className={({ isActive }) =>
                                            `flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${isActive
                                                ? 'bg-primary-800 text-accent-400'
                                                : 'text-primary-400 hover:bg-primary-800/50 hover:text-primary-300'
                                            }`
                                        }
                                    >
                                        <MapPin className="w-4 h-4 flex-shrink-0" />
                                        <span className="truncate">{mekan.name}</span>
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </nav>

            <div className={`p-2 border-t border-accent-500/10 ${collapsed ? 'px-3' : ''}`}>
                <button
                    onClick={handleLogout}
                    className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-primary-400 hover:bg-accent-500/10 hover:text-accent-400 transition-all duration-200 ${collapsed ? 'justify-center' : ''
                        }`}
                    title={collapsed ? 'Çıkış Yap' : undefined}
                >
                    <LogOut className="w-5 h-5 flex-shrink-0" />
                    <AnimatePresence>
                        {!collapsed && (
                            <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="font-medium"
                            >
                                Çıkış Yap
                            </motion.span>
                        )}
                    </AnimatePresence>
                </button>
            </div>
        </motion.aside>
    );
}

export default Sidebar;
