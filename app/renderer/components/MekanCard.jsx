import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Star, Heart, Clock } from 'lucide-react';
import RatingStars from './RatingStars';

function MekanCard({ mekan, index = 0, showFavoriteButton = true, onFavoriteToggle }) {
    const navigate = useNavigate();
    const [isFavorite, setIsFavorite] = React.useState(false);
    const [isHovered, setIsHovered] = React.useState(false);

    React.useEffect(() => {
        checkFavoriteStatus();
    }, [mekan.id]);

    const checkFavoriteStatus = async () => {
        try {
            const result = await window.electronAPI.isFavorite(mekan.id);
            if (result.success) {
                setIsFavorite(result.data);
            }
        } catch (error) {
            console.error('Error checking favorite status:', error);
        }
    };

    const handleClick = () => {
        navigate(`/mekan/${mekan.id}`);
    };

    const handleFavoriteClick = async (e) => {
        e.stopPropagation();
        try {
            if (isFavorite) {
                await window.electronAPI.removeFavorite(mekan.id);
                setIsFavorite(false);
            } else {
                await window.electronAPI.addFavorite(mekan.id);
                setIsFavorite(true);
            }
            if (onFavoriteToggle) {
                onFavoriteToggle(mekan.id, !isFavorite);
            }
        } catch (error) {
            console.error('Error toggling favorite:', error);
        }
    };

    const getCategoryColor = (category) => {
        const colors = {
            'restoran': 'from-accent-400 to-accent-600',
            'kafe': 'from-amber-600 to-orange-700',
            'fast-food': 'from-yellow-600 to-amber-700',
            'eglence': 'from-purple-600 to-pink-700',
            'bar': 'from-accent-500 to-accent-700',
            'tatlici': 'from-pink-600 to-rose-700'
        };
        return colors[category] || 'from-accent-500 to-accent-600';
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

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ y: -4, scale: 1.01 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            onClick={handleClick}
            className="glass rounded-2xl overflow-hidden cursor-pointer group border border-accent-500/10 hover:border-accent-500/30 transition-all"
        >
            <div className="relative h-40 overflow-hidden">
                {mekan.image_url ? (
                    <img
                        src={mekan.image_url}
                        alt={mekan.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${getCategoryColor(mekan.category)} flex items-center justify-center`}>
                        <MapPin className="w-12 h-12 text-white/50" />
                    </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-900/20 to-transparent" />

                <div className="absolute top-3 left-3">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getCategoryColor(mekan.category)} text-white shadow-lg`}>
                        {getCategoryLabel(mekan.category)}
                    </span>
                </div>

                {showFavoriteButton && (
                    <button
                        onClick={handleFavoriteClick}
                        className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${isFavorite
                            ? 'bg-accent-500 text-white'
                            : 'bg-primary-900/50 text-white hover:bg-accent-500'
                            }`}
                    >
                        <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                    </button>
                )}

                <div className="absolute bottom-3 right-3">
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary-900/80 backdrop-blur-sm">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="text-sm font-semibold text-white">
                            {mekan.rating?.toFixed(1) || '0.0'}
                        </span>
                    </div>
                </div>
            </div>

            <div className="p-4">
                <h3 className="text-lg font-semibold text-primary-100 mb-1 line-clamp-1 group-hover:text-accent-400 transition-colors">
                    {mekan.name}
                </h3>

                {mekan.description && (
                    <p className="text-sm text-primary-400 mb-3 line-clamp-2">
                        {mekan.description}
                    </p>
                )}

                <div className="flex items-center justify-between text-xs text-primary-400">
                    <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span className="truncate max-w-[150px]">
                            {mekan.address?.split(',')[0] || 'Konum bilinmiyor'}
                        </span>
                    </div>

                    {mekan.price_range && (
                        <div className="flex items-center gap-1">
                            <span className="text-accent-400 font-medium">{mekan.price_range}</span>
                        </div>
                    )}
                </div>

                {mekan.opening_hours && (
                    <div className="flex items-center gap-1 mt-2 text-xs text-primary-500">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{mekan.opening_hours}</span>
                    </div>
                )}
            </div>
        </motion.div>
    );
}

export default MekanCard;
