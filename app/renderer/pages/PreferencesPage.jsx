import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Utensils, Coffee, Pizza, PartyPopper, Wine, Cake, Compass } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

function PreferencesPage() {
    const [age, setAge] = useState('');
    const [category, setCategory] = useState('all');
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        try {
            const result = await window.electronAPI.getAllCategories();
            if (result.success) {
                setCategories(result.data || []);
            }
        } catch (error) {
            console.error('Error loading categories:', error);
        }
    };

    const getCategoryIcon = (value) => {
        const icons = {
            'restoran': Utensils,
            'kafe': Coffee,
            'fast-food': Pizza,
            'eglence': PartyPopper,
            'bar': Wine,
            'tatlici': Cake
        };
        return icons[value] || Compass;
    };

    const getCategoryGradient = (value) => {
        const gradients = {
            'restoran': 'from-orange-500 to-red-500',
            'kafe': 'from-amber-500 to-orange-500',
            'fast-food': 'from-yellow-500 to-amber-500',
            'eglence': 'from-purple-500 to-pink-500',
            'bar': 'from-indigo-500 to-purple-500',
            'tatlici': 'from-pink-500 to-rose-500'
        };
        return gradients[value] || 'from-accent-500 to-accent-600';
    };

    const handleSearch = () => {
        if (!age) {
            return;
        }

        setLoading(true);
        navigate(`/mekanlar/filtered?age=${age}&category=${category}`);
    };

    return (
        <PageWrapper
            title="Mükemmel Mekanı Keşfet"
            subtitle="Yaşınıza ve tercihlerinize göre size özel mekanları bulun"
        >
            <div className="max-w-3xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass rounded-2xl p-6 mb-6"
                >
                    <label className="block text-lg font-medium text-primary-200 mb-4">
                        Yaşınız
                    </label>
                    <input
                        type="number"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        placeholder="Yaşınızı girin"
                        min="1"
                        max="120"
                        className="input text-center text-2xl font-semibold py-4"
                    />
                    <p className="text-sm text-primary-500 mt-2 text-center">
                        Size uygun mekanları filtrelemek için yaşınızı girin
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass rounded-2xl p-6 mb-6"
                >
                    <label className="block text-lg font-medium text-primary-200 mb-4">
                        Kategori Seçin
                    </label>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setCategory('all')}
                            className={`p-4 rounded-xl flex flex-col items-center gap-2 transition-all duration-200 ${category === 'all'
                                ? 'bg-gradient-to-br from-accent-500 to-accent-600 text-white shadow-lg shadow-accent-500/30'
                                : 'bg-primary-800/50 text-primary-300 hover:bg-primary-700/50'
                                }`}
                        >
                            <Compass className="w-8 h-8" />
                            <span className="text-sm font-medium">Tümü</span>
                        </motion.button>

                        {categories.map((cat) => {
                            const Icon = getCategoryIcon(cat.value);
                            const isSelected = category === cat.value;

                            return (
                                <motion.button
                                    key={cat.value}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => setCategory(cat.value)}
                                    className={`p-4 rounded-xl flex flex-col items-center gap-2 transition-all duration-200 ${isSelected
                                        ? `bg-gradient-to-br ${getCategoryGradient(cat.value)} text-white shadow-lg`
                                        : 'bg-primary-800/50 text-primary-300 hover:bg-primary-700/50'
                                        }`}
                                >
                                    <Icon className="w-8 h-8" />
                                    <span className="text-sm font-medium">{cat.label}</span>
                                </motion.button>
                            );
                        })}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <button
                        onClick={handleSearch}
                        disabled={!age || loading}
                        className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                <Search className="w-6 h-6" />
                                <span>Mekanları Keşfet</span>
                            </>
                        )}
                    </button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mt-8"
                >
                    <TopRatedPreview />
                </motion.div>
            </div>
        </PageWrapper>
    );
}

function TopRatedPreview() {
    const [mekanlar, setMekanlar] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        loadTopRated();
    }, []);

    const loadTopRated = async () => {
        try {
            const result = await window.electronAPI.getTopRatedMekanlar(3);
            if (result.success) {
                setMekanlar(result.data || []);
            }
        } catch (error) {
            console.error('Error loading top rated:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return null;
    }

    if (mekanlar.length === 0) {
        return null;
    }

    return (
        <div>
            <h3 className="text-lg font-medium text-primary-300 mb-4">🏆 En Popüler Mekanlar</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {mekanlar.map((mekan, index) => (
                    <motion.div
                        key={mekan.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -2 }}
                        onClick={() => navigate(`/mekan/${mekan.id}`)}
                        className="glass-light rounded-xl p-4 cursor-pointer hover:bg-primary-700/30 transition-all"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                                {mekan.image_url ? (
                                    <img src={mekan.image_url} alt={mekan.name} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-accent-400 to-accent-600" />
                                )}
                            </div>
                            <div className="min-w-0">
                                <p className="font-medium text-primary-200 truncate">{mekan.name}</p>
                                <p className="text-sm text-primary-400">⭐ {mekan.rating?.toFixed(1) || '0.0'}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

export default PreferencesPage;
