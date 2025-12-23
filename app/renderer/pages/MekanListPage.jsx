import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Filter, SlidersHorizontal, ArrowLeft } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import MekanCard from '../components/MekanCard';
import LoadingSkeleton from '../components/LoadingSkeleton';

function MekanListPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [mekanlar, setMekanlar] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const age = searchParams.get('age') || '';
    const category = searchParams.get('category') || 'all';

    useEffect(() => {
        if (age) {
            loadMekanlar();
        } else {
            navigate('/mekanlar');
        }
    }, [age, category]);

    const loadMekanlar = async () => {
        setLoading(true);
        setError(null);

        try {
            const result = await window.electronAPI.getMekansByPreferences({
                age: parseInt(age),
                category: category === 'all' ? '' : category
            });

            if (result.success) {
                setMekanlar(result.data || []);
            } else {
                setError(result.error || 'Mekanlar yüklenirken bir hata oluştu');
            }
        } catch (err) {
            console.error('Error loading mekanlar:', err);
            setError('Bir hata oluştu');
        } finally {
            setLoading(false);
        }
    };

    const getCategoryLabel = (value) => {
        const labels = {
            'all': 'Tümü',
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
            title="Mekan Önerileri"
            subtitle={`${age} yaş için ${getCategoryLabel(category)} kategorisinde ${mekanlar.length} mekan bulundu`}
            action={
                <button
                    onClick={() => navigate('/preferences')}
                    className="btn-secondary flex items-center gap-2"
                >
                    <SlidersHorizontal className="w-4 h-4" />
                    <span>Filtreleri Değiştir</span>
                </button>
            }
        >
            <motion.button
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => navigate('/preferences')}
                className="flex items-center gap-2 text-primary-400 hover:text-primary-200 transition-colors mb-4"
            >
                <ArrowLeft className="w-4 h-4" />
                <span>Tercihlere Dön</span>
            </motion.button>

            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap gap-2 mb-6"
            >
                <span className="badge badge-accent">
                    Yaş: {age}
                </span>
                <span className="badge badge-accent">
                    Kategori: {getCategoryLabel(category)}
                </span>
            </motion.div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <LoadingSkeleton type="card" count={6} />
                </div>
            ) : error ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12"
                >
                    <p className="text-red-400 mb-4">{error}</p>
                    <button
                        onClick={loadMekanlar}
                        className="btn-secondary"
                    >
                        Tekrar Dene
                    </button>
                </motion.div>
            ) : mekanlar.length === 0 ? (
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
                    <p className="text-primary-400 mb-6">
                        Bu kriterlere uygun mekan bulunamadı. Filtreleri değiştirmeyi deneyin.
                    </p>
                    <button
                        onClick={() => navigate('/preferences')}
                        className="btn-primary"
                    >
                        Filtreleri Değiştir
                    </button>
                </motion.div>
            ) : (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {mekanlar.map((mekan, index) => (
                        <MekanCard
                            key={mekan.id}
                            mekan={mekan}
                            index={index}
                        />
                    ))}
                </motion.div>
            )}
        </PageWrapper>
    );
}

export default MekanListPage;
