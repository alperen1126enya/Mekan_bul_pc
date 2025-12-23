import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Search } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import MekanCard from '../components/MekanCard';
import LoadingSkeleton from '../components/LoadingSkeleton';

function FavoritesPage() {
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadFavorites();
    }, []);

    const loadFavorites = async () => {
        setLoading(true);
        try {
            const result = await window.electronAPI.getFavorites();
            if (result.success) {
                setFavorites(result.data || []);
            }
        } catch (error) {
            console.error('Error loading favorites:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFavoriteToggle = (mekanId, isFavorite) => {
        if (!isFavorite) {
            setFavorites(prev => prev.filter(m => m.id !== mekanId));
        }
    };

    return (
        <PageWrapper
            title="Favorilerim"
            subtitle="Kaydettiğiniz mekanları burada görebilirsiniz"
        >
            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <LoadingSkeleton type="card" count={6} />
                </div>
            ) : favorites.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12"
                >
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-primary-800/50 flex items-center justify-center">
                        <Heart className="w-12 h-12 text-primary-500" />
                    </div>
                    <h3 className="text-xl font-medium text-primary-300 mb-2">
                        Favori Mekan Yok
                    </h3>
                    <p className="text-primary-400 mb-6">
                        Beğendiğiniz mekanları favorilere ekleyerek daha sonra kolayca ulaşabilirsiniz.
                    </p>
                </motion.div>
            ) : (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {favorites.map((mekan, index) => (
                        <MekanCard
                            key={mekan.id}
                            mekan={mekan}
                            index={index}
                            onFavoriteToggle={handleFavoriteToggle}
                        />
                    ))}
                </motion.div>
            )}
        </PageWrapper>
    );
}

export default FavoritesPage;
