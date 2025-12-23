import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, User } from 'lucide-react';
import RatingStars from './RatingStars';
import { useAuth } from '../context/AuthContext';

function CommentBox({ mekanId, onCommentAdded }) {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { user } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user) {
            setError('Yorum yapmak için giriş yapmalısınız');
            return;
        }

        if (rating === 0) {
            setError('Lütfen bir puan verin');
            return;
        }

        if (!comment.trim()) {
            setError('Lütfen bir yorum yazın');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const result = await window.electronAPI.addComment({
                mekan_id: mekanId,
                rating,
                comment: comment.trim()
            });

            if (result.success) {
                setRating(0);
                setComment('');
                if (onCommentAdded) {
                    onCommentAdded();
                }
            } else {
                setError(result.error || 'Yorum eklenirken bir hata oluştu');
            }
        } catch (err) {
            console.error('Error adding comment:', err);
            setError('Bir hata oluştu');
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return (
            <div className="glass rounded-xl p-4 text-center">
                <p className="text-primary-400">Yorum yapmak için giriş yapmalısınız</p>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-xl p-4"
        >
            <h4 className="font-medium text-primary-200 mb-3">Yorum Yaz</h4>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm text-primary-400 mb-2">Puanınız</label>
                    <RatingStars
                        rating={rating}
                        interactive={true}
                        onChange={setRating}
                        size="lg"
                    />
                </div>

                <div>
                    <label className="block text-sm text-primary-400 mb-2">Yorumunuz</label>
                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Bu mekan hakkında ne düşünüyorsunuz?"
                        rows={3}
                        maxLength={1000}
                        className="input resize-none"
                        disabled={loading}
                    />
                    <p className="text-xs text-primary-500 mt-1 text-right">
                        {comment.length}/1000
                    </p>
                </div>

                {error && (
                    <p className="text-sm text-red-400">{error}</p>
                )}

                <button
                    type="submit"
                    disabled={loading || rating === 0 || !comment.trim()}
                    className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                    {loading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                        <>
                            <Send className="w-4 h-4" />
                            <span>Yorum Gönder</span>
                        </>
                    )}
                </button>
            </form>
        </motion.div>
    );
}

export function CommentItem({ comment, index = 0 }) {
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('tr-TR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="glass-light rounded-xl p-4"
        >
            <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-semibold text-sm">
                        {comment.username?.charAt(0).toUpperCase() || 'U'}
                    </span>
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-primary-200">{comment.username}</span>
                        <span className="text-xs text-primary-500">{formatDate(comment.created_at)}</span>
                    </div>

                    <RatingStars rating={comment.rating} size="sm" />

                    <p className="mt-2 text-sm text-primary-300 whitespace-pre-wrap">
                        {comment.comment}
                    </p>
                </div>
            </div>
        </motion.div>
    );
}

export default CommentBox;
