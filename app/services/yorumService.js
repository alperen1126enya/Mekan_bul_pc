const {
    addComment,
    getCommentsByMekanId
} = require('../database/queries');
const { getCurrentUserId, isAuthenticated } = require('./authService');

function add({ mekan_id, rating, comment }) {
    try {
        if (!isAuthenticated()) {
            return { success: false, data: null, error: 'Yorum yapmak için giriş yapmalısınız' };
        }

        if (!mekan_id) {
            return { success: false, data: null, error: 'Mekan ID gerekli' };
        }

        const ratingNum = parseInt(rating);
        if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
            return { success: false, data: null, error: 'Puan 1-5 arasında olmalı' };
        }

        if (!comment || comment.trim().length === 0) {
            return { success: false, data: null, error: 'Yorum boş olamaz' };
        }

        if (comment.length > 1000) {
            return { success: false, data: null, error: 'Yorum en fazla 1000 karakter olabilir' };
        }

        const user_id = getCurrentUserId();

        const newComment = addComment({
            mekan_id,
            user_id,
            rating: ratingNum,
            comment: comment.trim()
        });

        console.log(`Comment added to mekan ${mekan_id} by user ${user_id}`);

        return {
            success: true,
            data: newComment,
            error: null
        };
    } catch (error) {
        console.error('Add comment error:', error);
        return { success: false, data: null, error: 'Yorum eklenirken bir hata oluştu' };
    }
}

function getByMekanId(mekanId) {
    try {
        if (!mekanId) {
            return { success: false, data: null, error: 'Mekan ID gerekli' };
        }

        const comments = getCommentsByMekanId(mekanId);

        return {
            success: true,
            data: comments,
            error: null
        };
    } catch (error) {
        console.error('Get comments error:', error);
        return { success: false, data: null, error: 'Yorumlar yüklenirken bir hata oluştu' };
    }
}

module.exports = {
    add,
    getByMekanId
};
