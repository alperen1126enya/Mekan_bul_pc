import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Calendar, Heart, Clock, MapPin, MessageCircle } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { useAuth } from '../context/AuthContext';
import LoadingSkeleton from '../components/LoadingSkeleton';

function ProfilePage() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [favorites, setFavorites] = useState([]);
    const [recentViews, setRecentViews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProfileData();
    }, []);

    const loadProfileData = async () => {
        setLoading(true);
        try {
            const [favResult, recentResult] = await Promise.all([
                window.electronAPI.getFavorites(),
                window.electronAPI.getRecentViews(5)
            ]);

            if (favResult.success) {
                setFavorites(favResult.data || []);
            }
            if (recentResult.success) {
                setRecentViews(recentResult.data || []);
            }
        } catch (error) {
            console.error('Error loading profile data:', error);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('tr-TR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <PageWrapper
            title="Profilim"
            subtitle="Hesap bilgileriniz ve aktiviteleriniz"
        >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass rounded-2xl p-6 text-center"
                >
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center shadow-lg shadow-accent-500/30">
                        <span className="text-4xl font-bold text-white">
                            {user?.username?.charAt(0).toUpperCase() || 'U'}
                        </span>
                    </div>

                    <h2 className="text-xl font-bold text-primary-100 mb-1">
                        {user?.username || 'Kullanıcı'}
                    </h2>
                    <p className="text-primary-400 mb-4">{user?.email || ''}</p>

                    <div className="flex justify-center gap-6 pt-4 border-t border-primary-700/50">
                        <div className="text-center">
                            <p className="text-2xl font-bold text-accent-400">{favorites.length}</p>
                            <p className="text-sm text-primary-400">Favori</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-bold text-accent-400">{recentViews.length}</p>
                            <p className="text-sm text-primary-400">Ziyaret</p>
                        </div>
                    </div>
                </motion.div>

                <div className="lg:col-span-2 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="glass rounded-2xl p-6"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <Heart className="w-5 h-5 text-red-400" />
                                <h3 className="text-lg font-semibold text-primary-100">Favorilerim</h3>
                            </div>
                            {favorites.length > 0 && (
                                <button
                                    onClick={() => navigate('/favorites')}
                                    className="text-sm text-accent-400 hover:text-accent-300"
                                >
                                    Tümünü Gör
                                </button>
                            )}
                        </div>

                        {loading ? (
                            <div className="space-y-3">
                                <LoadingSkeleton type="list" count={3} />
                            </div>
                        ) : favorites.length === 0 ? (
                            <p className="text-center text-primary-400 py-4">
                                Henüz favori mekanınız yok
                            </p>
                        ) : (
                            <div className="space-y-3">
                                {favorites.slice(0, 3).map((mekan) => (
                                    <div
                                        key={mekan.id}
                                        onClick={() => navigate(`/mekan/${mekan.id}`)}
                                        className="flex items-center gap-4 p-3 rounded-xl bg-primary-800/30 hover:bg-primary-800/50 cursor-pointer transition-colors"
                                    >
                                        <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                                            {mekan.image_url ? (
                                                <img src={mekan.image_url} alt={mekan.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full bg-gradient-to-br from-accent-400 to-accent-600" />
                                            )}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="font-medium text-primary-200 truncate">{mekan.name}</p>
                                            <p className="text-sm text-primary-400">⭐ {mekan.rating?.toFixed(1) || '0.0'}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="glass rounded-2xl p-6"
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <Clock className="w-5 h-5 text-accent-400" />
                            <h3 className="text-lg font-semibold text-primary-100">Son Bakılanlar</h3>
                        </div>

                        {loading ? (
                            <div className="space-y-3">
                                <LoadingSkeleton type="list" count={3} />
                            </div>
                        ) : recentViews.length === 0 ? (
                            <p className="text-center text-primary-400 py-4">
                                Henüz mekan görüntülemediniz
                            </p>
                        ) : (
                            <div className="space-y-3">
                                {recentViews.map((mekan) => (
                                    <div
                                        key={mekan.id}
                                        onClick={() => navigate(`/mekan/${mekan.id}`)}
                                        className="flex items-center gap-4 p-3 rounded-xl bg-primary-800/30 hover:bg-primary-800/50 cursor-pointer transition-colors"
                                    >
                                        <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                                            {mekan.image_url ? (
                                                <img src={mekan.image_url} alt={mekan.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full bg-gradient-to-br from-accent-400 to-accent-600" />
                                            )}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="font-medium text-primary-200 truncate">{mekan.name}</p>
                                            <div className="flex items-center gap-2 text-sm text-primary-400">
                                                <MapPin className="w-3.5 h-3.5" />
                                                <span className="truncate">{mekan.address?.split(',')[0]}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </motion.div>
                </div>
            </div>
        </PageWrapper>
    );
}

export default ProfilePage;
