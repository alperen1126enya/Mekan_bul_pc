const {
    addFavorite,
    removeFavorite,
    getFavoritesByUserId,
    isFavorite
} = require('../database/queries');
const { getCurrentUserId, isAuthenticated } = require('./authService');

function add(mekanId) {
    try {
        if (!isAuthenticated()) {
            return { success: false, data: null, error: 'Favorilere eklemek için giriş yapmalısınız' };
        }

        if (!mekanId) {
            return { success: false, data: null, error: 'Mekan ID gerekli' };
        }

        const user_id = getCurrentUserId();
        addFavorite({ user_id, mekan_id: mekanId });

        console.log(`Mekan ${mekanId} added to favorites by user ${user_id}`);

        return {
            success: true,
            data: { mekan_id: mekanId },
            error: null
        };
    } catch (error) {
        console.error('Add favorite error:', error);
        return { success: false, data: null, error: 'Favorilere eklenirken bir hata oluştu' };
    }
}

function remove(mekanId) {
    try {
        if (!isAuthenticated()) {
            return { success: false, data: null, error: 'Bu işlem için giriş yapmalısınız' };
        }

        if (!mekanId) {
            return { success: false, data: null, error: 'Mekan ID gerekli' };
        }

        const user_id = getCurrentUserId();
        removeFavorite({ user_id, mekan_id: mekanId });

        console.log(`Mekan ${mekanId} removed from favorites by user ${user_id}`);

        return {
            success: true,
            data: { mekan_id: mekanId },
            error: null
        };
    } catch (error) {
        console.error('Remove favorite error:', error);
        return { success: false, data: null, error: 'Favorilerden kaldırılırken bir hata oluştu' };
    }
}

function getAll() {
    try {
        if (!isAuthenticated()) {
            return { success: false, data: null, error: 'Favorileri görmek için giriş yapmalısınız' };
        }

        const user_id = getCurrentUserId();
        const favorites = getFavoritesByUserId(user_id);

        return {
            success: true,
            data: favorites,
            error: null
        };
    } catch (error) {
        console.error('Get favorites error:', error);
        return { success: false, data: null, error: 'Favoriler yüklenirken bir hata oluştu' };
    }
}

function checkIsFavorite(mekanId) {
    try {
        if (!isAuthenticated()) {
            return { success: true, data: false, error: null };
        }

        if (!mekanId) {
            return { success: false, data: null, error: 'Mekan ID gerekli' };
        }

        const user_id = getCurrentUserId();
        const result = isFavorite({ user_id, mekan_id: mekanId });

        return {
            success: true,
            data: result,
            error: null
        };
    } catch (error) {
        console.error('Check favorite error:', error);
        return { success: false, data: null, error: 'Favori durumu kontrol edilirken bir hata oluştu' };
    }
}

module.exports = {
    add,
    remove,
    getAll,
    checkIsFavorite
};
