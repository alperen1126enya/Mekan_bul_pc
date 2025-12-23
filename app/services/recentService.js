const {
    addRecentView,
    getRecentViewsByUserId
} = require('../database/queries');
const { getCurrentUserId, isAuthenticated } = require('./authService');

function add(mekanId) {
    try {
        if (!isAuthenticated()) {
            return { success: true, data: null, error: null };
        }

        if (!mekanId) {
            return { success: false, data: null, error: 'Mekan ID gerekli' };
        }

        const user_id = getCurrentUserId();
        addRecentView({ user_id, mekan_id: mekanId });

        console.log(`Mekan ${mekanId} added to recent views for user ${user_id}`);

        return {
            success: true,
            data: { mekan_id: mekanId },
            error: null
        };
    } catch (error) {
        console.error('Add recent view error:', error);
        return { success: false, data: null, error: 'Son bakılanlar güncellenirken bir hata oluştu' };
    }
}

function getAll(limit = 10) {
    try {
        if (!isAuthenticated()) {
            return { success: true, data: [], error: null };
        }

        const user_id = getCurrentUserId();
        const recentViews = getRecentViewsByUserId(user_id, limit);

        return {
            success: true,
            data: recentViews,
            error: null
        };
    } catch (error) {
        console.error('Get recent views error:', error);
        return { success: false, data: null, error: 'Son bakılanlar yüklenirken bir hata oluştu' };
    }
}

module.exports = {
    add,
    getAll
};
