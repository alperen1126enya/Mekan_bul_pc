import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ArrowLeft,
    MapPin,
    Clock,
    Phone,
    ExternalLink,
    Heart,
    Star,
    DollarSign,
    MessageCircle
} from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import RatingStars from '../components/RatingStars';
import CommentBox, { CommentItem } from '../components/CommentBox';
import LoadingSkeleton from '../components/LoadingSkeleton';

function MekanDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [mekan, setMekan] = useState(null);
    const [comments, setComments] = useState([]);
    const [isFavorite, setIsFavorite] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (id) {
            loadMekanDetails();
            loadComments();
            checkFavoriteStatus();
            trackRecentView();
        }
    }, [id]);

    const loadMekanDetails = async () => {
        setLoading(true);
        setError(null);

        try {
            const result = await window.electronAPI.getMekanById(parseInt(id));
            if (result.success) {
                setMekan(result.data);
            } else {
                setError(result.error || 'Mekan bulunamadı');
            }
        } catch (err) {
            console.error('Error loading mekan:', err);
            setError('Bir hata oluştu');
        } finally {
            setLoading(false);
        }
    };

    const loadComments = async () => {
        try {
            const result = await window.electronAPI.getComments(parseInt(id));
            if (result.success) {
                setComments(result.data || []);
            }
        } catch (err) {
            console.error('Error loading comments:', err);
        }
    };

    const checkFavoriteStatus = async () => {
        try {
            const result = await window.electronAPI.isFavorite(parseInt(id));
            if (result.success) {
                setIsFavorite(result.data);
            }
        } catch (err) {
            console.error('Error checking favorite:', err);
        }
    };

    const trackRecentView = async () => {
        try {
            await window.electronAPI.addRecentView(parseInt(id));
        } catch (err) {
            console.error('Error tracking view:', err);
        }
    };

    const handleFavoriteToggle = async () => {
        try {
            if (isFavorite) {
                await window.electronAPI.removeFavorite(parseInt(id));
                setIsFavorite(false);
            } else {
                await window.electronAPI.addFavorite(parseInt(id));
                setIsFavorite(true);
            }
        } catch (err) {
            console.error('Error toggling favorite:', err);
        }
    };

    const handleOpenMaps = async () => {
        if (mekan?.maps_url) {
            await window.electronAPI.openExternal(mekan.maps_url);
        }
    };

    const handleCommentAdded = () => {
        loadComments();
        loadMekanDetails();
    };

    const getCategoryLabel = (category) => {
        const labels = {
            'restoran': 'Restoran',
            'kafe': 'Kafe',
            'fast-food': 'Fast Food',
            'eglence': 'Eğlence',
            'bar': 'Bar',
            'tatlici': 'Tatlıcı'
        };
        return labels[category] || category;
    };

    const getCategoryGradient = (category) => {
        const gradients = {
            'restoran': 'from-orange-500 to-red-500',
            'kafe': 'from-amber-500 to-orange-500',
            'fast-food': 'from-yellow-500 to-amber-500',
            'eglence': 'from-purple-500 to-pink-500',
            'bar': 'from-indigo-500 to-purple-500',
            'tatlici': 'from-pink-500 to-rose-500'
        };
        return gradients[category] || 'from-accent-500 to-accent-600';
    };

    if (loading) {
        return (
            <PageWrapper>
                <LoadingSkeleton type="detail" />
            </PageWrapper>
        );
    }

    if (error || !mekan) {
        return (
            <PageWrapper>
                <div className="text-center py-12">
                    <p className="text-red-400 mb-4">{error || 'Mekan bulunamadı'}</p>
                    <button
                        onClick={() => navigate(-1)}
                        className="btn-secondary"
                    >
                        Geri Dön
                    </button>
                </div>
            </PageWrapper>
        );
    }

    return (
        <PageWrapper>
            <motion.button
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-primary-400 hover:text-primary-200 transition-colors mb-4"
            >
                <ArrowLeft className="w-4 h-4" />
                <span>Geri</span>
            </motion.button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="relative rounded-2xl overflow-hidden"
                    >
                        {mekan.image_url ? (
                            <img
                                src={mekan.image_url}
                                alt={mekan.name}
                                className="w-full h-64 md:h-80 object-cover"
                            />
                        ) : (
                            <div className={`w-full h-64 md:h-80 bg-gradient-to-br ${getCategoryGradient(mekan.category)} flex items-center justify-center`}>
                                <MapPin className="w-24 h-24 text-white/30" />
                            </div>
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-transparent to-transparent" />

                        <div className="absolute top-4 left-4">
                            <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-gradient-to-r ${getCategoryGradient(mekan.category)} text-white shadow-lg`}>
                                {getCategoryLabel(mekan.category)}
                            </span>
                        </div>

                        <button
                            onClick={handleFavoriteToggle}
                            className={`absolute top-4 right-4 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${isFavorite
                                ? 'bg-red-500 text-white'
                                : 'bg-primary-900/50 backdrop-blur-sm text-white hover:bg-red-500'
                                }`}
                        >
                            <Heart className={`w-6 h-6 ${isFavorite ? 'fill-current' : ''}`} />
                        </button>

                        <div className="absolute bottom-4 left-4 right-4">
                            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
                                {mekan.name}
                            </h1>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <RatingStars rating={mekan.rating || 0} size="md" />
                                    <span className="text-lg font-semibold text-white">
                                        {mekan.rating?.toFixed(1) || '0.0'}
                                    </span>
                                </div>
                                <span className="text-primary-300">
                                    ({comments.length} yorum)
                                </span>
                            </div>
                        </div>
                    </motion.div>

                    {mekan.description && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="glass rounded-2xl p-6"
                        >
                            <h3 className="text-lg font-semibold text-primary-100 mb-3">Hakkında</h3>
                            <p className="text-primary-300 leading-relaxed">{mekan.description}</p>
                        </motion.div>
                    )}

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <MessageCircle className="w-5 h-5 text-accent-400" />
                            <h3 className="text-lg font-semibold text-primary-100">
                                Yorumlar ({comments.length})
                            </h3>
                        </div>

                        <CommentBox mekanId={parseInt(id)} onCommentAdded={handleCommentAdded} />

                        <div className="mt-4 space-y-3">
                            {comments.length === 0 ? (
                                <p className="text-center text-primary-400 py-8">
                                    Henüz yorum yok. İlk yorumu siz yazın!
                                </p>
                            ) : (
                                comments.map((comment, index) => (
                                    <CommentItem key={comment.id} comment={comment} index={index} />
                                ))
                            )}
                        </div>
                    </motion.div>
                </div>

                <div className="space-y-6">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="glass rounded-2xl p-6 space-y-4"
                    >
                        <h3 className="text-lg font-semibold text-primary-100">Bilgiler</h3>

                        {mekan.address && (
                            <div className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-accent-400 flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-sm text-primary-400">Adres</p>
                                    <p className="text-primary-200">{mekan.address}</p>
                                </div>
                            </div>
                        )}

                        {mekan.opening_hours && (
                            <div className="flex items-start gap-3">
                                <Clock className="w-5 h-5 text-accent-400 flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-sm text-primary-400">Çalışma Saatleri</p>
                                    <p className="text-primary-200">{mekan.opening_hours}</p>
                                </div>
                            </div>
                        )}

                        {mekan.phone && (
                            <div className="flex items-start gap-3">
                                <Phone className="w-5 h-5 text-accent-400 flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-sm text-primary-400">Telefon</p>
                                    <p className="text-primary-200">{mekan.phone}</p>
                                </div>
                            </div>
                        )}

                        {mekan.price_range && (
                            <div className="flex items-start gap-3">
                                <DollarSign className="w-5 h-5 text-accent-400 flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-sm text-primary-400">Fiyat Aralığı</p>
                                    <p className="text-primary-200">{mekan.price_range}</p>
                                </div>
                            </div>
                        )}

                        <div className="flex items-start gap-3">
                            <Star className="w-5 h-5 text-accent-400 flex-shrink-0 mt-0.5" />
                            <div>
                                <p className="text-sm text-primary-400">Yaş Aralığı</p>
                                <p className="text-primary-200">{mekan.age_min} - {mekan.age_max} yaş</p>
                            </div>
                        </div>

                        {mekan.maps_url && (
                            <button
                                onClick={handleOpenMaps}
                                className="btn-primary w-full flex items-center justify-center gap-2"
                            >
                                <ExternalLink className="w-4 h-4" />
                                <span>Haritada Göster</span>
                            </button>
                        )}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="glass rounded-2xl p-6 text-center"
                    >
                        <div className="text-5xl font-bold text-primary-100 mb-2">
                            {mekan.rating?.toFixed(1) || '0.0'}
                        </div>
                        <RatingStars rating={mekan.rating || 0} size="lg" />
                        <p className="text-primary-400 mt-2">{comments.length} değerlendirme</p>
                    </motion.div>
                </div>
            </div>
        </PageWrapper>
    );
}

export default MekanDetailPage;
