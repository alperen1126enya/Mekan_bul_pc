import React from 'react';
import { Star } from 'lucide-react';

function RatingStars({ rating, size = 'md', interactive = false, onChange, showValue = false }) {
    const [hoverRating, setHoverRating] = React.useState(0);

    const sizes = {
        sm: 'w-4 h-4',
        md: 'w-5 h-5',
        lg: 'w-6 h-6'
    };

    const sizeClass = sizes[size] || sizes.md;

    const handleClick = (value) => {
        if (interactive && onChange) {
            onChange(value);
        }
    };

    const handleMouseEnter = (value) => {
        if (interactive) {
            setHoverRating(value);
        }
    };

    const handleMouseLeave = () => {
        if (interactive) {
            setHoverRating(0);
        }
    };

    const displayRating = hoverRating || rating;

    return (
        <div className="flex items-center gap-1">
            <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => {
                    const filled = star <= displayRating;
                    const halfFilled = !filled && star - 0.5 <= displayRating;

                    return (
                        <button
                            key={star}
                            type="button"
                            onClick={() => handleClick(star)}
                            onMouseEnter={() => handleMouseEnter(star)}
                            onMouseLeave={handleMouseLeave}
                            disabled={!interactive}
                            className={`transition-all duration-150 ${interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'
                                }`}
                        >
                            <Star
                                className={`${sizeClass} transition-colors duration-150 ${filled
                                        ? 'text-yellow-400 fill-yellow-400'
                                        : halfFilled
                                            ? 'text-yellow-400 fill-yellow-400/50'
                                            : 'text-primary-600'
                                    }`}
                            />
                        </button>
                    );
                })}
            </div>
            {showValue && (
                <span className="ml-1 text-sm font-medium text-primary-300">
                    {rating.toFixed(1)}
                </span>
            )}
        </div>
    );
}

export default RatingStars;
