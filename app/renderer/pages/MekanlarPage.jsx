import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Filter, UtensilsCrossed, Coffee, Pizza, PartyPopper, Wine, Cake, Compass, Star } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import MekanCard from '../components/MekanCard';
import LoadingSkeleton from '../components/LoadingSkeleton';

function MekanlarPage() {
    const navigate = useNavigate();
    const [mekanlar, setMekanlar] = useState([]);
    const [filteredMekanlar, setFilteredMekanlar] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    useEffect(() => {
        filterMekanlar();
    }, [mekanlar, selectedCategory, searchQuery]);

    const loadData = async () => {
        setLoading(true);
        try {
            const [mekanResult, catResult] = await Promise.all([
                window.electronAPI.getTopRatedMekanlar(50),
                window.electronAPI.getAllCategories()
            ]);

            if (mekanResult.success) {
                setMekanlar(mekanResult.data || []);
            }
            if (catResult.success) {
                setCategories(catResult.data || []);
            }
        } catch (error) {
            console.error('Error loading data:', error);
        } finally {
            setLoading(false);
        }
    };

    const filterMekanlar = () => {
        let filtered = [...mekanlar];

        if (selectedCategory && selectedCategory !== 'all') {
            filtered = filtered.filter(m => m.category === selectedCategory);
        }

        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(m =>
                m.name.toLowerCase().includes(query) ||
                m.description?.toLowerCase().includes(query) ||
                m.address?.toLowerCase().includes(query)
            );
        }

        setFilteredMekanlar(filtered);
    };

    const getCategoryIcon = (value) => {
        const icons = {
            'restoran': UtensilsCrossed,
            'kafe': Coffee,
            'fast-food': Pizza,
            'eglence': PartyPopper,
            'bar': Wine,
            'tatlici': Cake
        };
        return icons[value] || Compass;
    };

    const getCategoryLabel = (value) => {
        const labels = {
            'restoran': 'Restoran',
            'kafe': 'Kafe',
            'fast-food': 'Fast Food',
            'eglence': 'Eğlence',
            'bar': 'Bar',
            'tatlici': 'Tatlıcı'
        };
        return labels[value] || value;
    };

    return (
        <PageWrapper
            title="Tüm Mekanlar"
            subtitle={`${filteredMekanlar.length} mekan listeleniyor`}
        >
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6"
            >
                <div className="relative mb-4">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-500" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Mekan ara..."
                        className="input pl-12"
                    />
                </div>

                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={() => setSelectedCategory('all')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 ${selectedCategory === 'all'
                            ? 'bg-accent-500 text-white'
                            : 'bg-primary-800/50 text-primary-300 hover:bg-primary-700/50'
                            }`}
                    >
                        <Compass className="w-4 h-4" />
                        <span>Tümü</span>
                    </button>

                    {categories.map((cat) => {
                        const Icon = getCategoryIcon(cat.value);
                        return (
                            <button
                                key={cat.value}
                                onClick={() => setSelectedCategory(cat.value)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 ${selectedCategory === cat.value
                                    ? 'bg-accent-500 text-white'
                                    : 'bg-primary-800/50 text-primary-300 hover:bg-primary-700/50'
                                    }`}
                            >
                                <Icon className="w-4 h-4" />
                                <span>{cat.label}</span>
                            </button>
                        );
                    })}
                </div>
            </motion.div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <LoadingSkeleton type="card" count={6} />
                </div>
            ) : filteredMekanlar.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12"
                >
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-primary-800/50 flex items-center justify-center">
                        <Search className="w-12 h-12 text-primary-500" />
                    </div>
                    <h3 className="text-xl font-medium text-primary-300 mb-2">
                        Mekan Bulunamadı
                    </h3>
                    <p className="text-primary-400">
                        Arama kriterlerinize uygun mekan bulunamadı.
                    </p>
                </motion.div>
            ) : (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {filteredMekanlar.map((mekan, index) => (
                        <MekanCard
                            key={mekan.id}
                            mekan={mekan}
                            index={index}
                        />
                    ))}
                </motion.div>
            )}

            {!loading && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4"
                >
                    {categories.map((cat) => {
                        const count = mekanlar.filter(m => m.category === cat.value).length;
                        const Icon = getCategoryIcon(cat.value);
                        return (
                            <div
                                key={cat.value}
                                className="glass-light rounded-xl p-4 text-center cursor-pointer hover:bg-accent-500/10 transition-colors"
                                onClick={() => setSelectedCategory(cat.value)}
                            >
                                <Icon className="w-6 h-6 mx-auto mb-2 text-accent-400" />
                                <p className="text-lg font-bold text-primary-100">{count}</p>
                                <p className="text-sm text-primary-400">{cat.label}</p>
                            </div>
                        );
                    })}
                </motion.div>
            )}
        </PageWrapper>
    );
}

export default MekanlarPage;
