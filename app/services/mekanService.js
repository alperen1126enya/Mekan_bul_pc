const {
    getMekanlarByPreferences,
    getMekanById,
    getTopRatedMekanlar,
    getAllCategories
} = require('../database/queries');

function getByPreferences({ age, category }) {
    try {
        if (!age || age < 0 || age > 120) {
            return { success: false, data: null, error: 'Geçerli bir yaş girin (0-120)' };
        }

        const mekanlar = getMekanlarByPreferences({
            age: parseInt(age),
            category: category || 'all',
            limit: 6
        });

        console.log(`Found ${mekanlar.length} mekanlar for age ${age}, category: ${category || 'all'}`);

        return {
            success: true,
            data: mekanlar,
            error: null
        };
    } catch (error) {
        console.error('Get mekanlar by preferences error:', error);
        return { success: false, data: null, error: 'Mekanlar yüklenirken bir hata oluştu' };
    }
}

function getById(id) {
    try {
        if (!id) {
            return { success: false, data: null, error: 'Mekan ID gerekli' };
        }

        const mekan = getMekanById(id);

        if (!mekan) {
            return { success: false, data: null, error: 'Mekan bulunamadı' };
        }

        return {
            success: true,
            data: mekan,
            error: null
        };
    } catch (error) {
        console.error('Get mekan by id error:', error);
        return { success: false, data: null, error: 'Mekan bilgisi alınırken bir hata oluştu' };
    }
}

function getTopRated(limit = 6) {
    try {
        const mekanlar = getTopRatedMekanlar(limit);

        return {
            success: true,
            data: mekanlar,
            error: null
        };
    } catch (error) {
        console.error('Get top rated mekanlar error:', error);
        return { success: false, data: null, error: 'En çok beğenilen mekanlar yüklenirken bir hata oluştu' };
    }
}

function getCategories() {
    try {
        const categories = getAllCategories();

        const categoryLabels = {
            'restoran': 'Restoran',
            'kafe': 'Kafe',
            'fast-food': 'Fast Food',
            'eglence': 'Eğlence',
            'bar': 'Bar',
            'tatlici': 'Tatlıcı'
        };

        const formattedCategories = categories.map(cat => ({
            value: cat,
            label: categoryLabels[cat] || cat.charAt(0).toUpperCase() + cat.slice(1)
        }));

        return {
            success: true,
            data: formattedCategories,
            error: null
        };
    } catch (error) {
        console.error('Get categories error:', error);
        return { success: false, data: null, error: 'Kategoriler yüklenirken bir hata oluştu' };
    }
}

module.exports = {
    getByPreferences,
    getById,
    getTopRated,
    getCategories
};
