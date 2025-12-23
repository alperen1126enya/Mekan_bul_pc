const { ipcMain, shell } = require('electron');
const authService = require('../services/authService');
const mekanService = require('../services/mekanService');
const yorumService = require('../services/yorumService');
const favoritesService = require('../services/favoritesService');
const recentService = require('../services/recentService');
const channels = require('./channels');

function wrapHandler(handler) {
    return async (event, ...args) => {
        try {
            const result = await handler(...args);
            return result;
        } catch (error) {
            console.error('IPC Handler Error:', error);
            return {
                success: false,
                data: null,
                error: error.message || 'Beklenmeyen bir hata oluştu'
            };
        }
    };
}

function registerIpcHandlers() {
    ipcMain.handle(channels.AUTH.REGISTER, wrapHandler(async (userData) => {
        console.log('IPC: auth:register called');
        return await authService.register(userData);
    }));

    ipcMain.handle(channels.AUTH.LOGIN, wrapHandler(async (credentials) => {
        console.log('IPC: auth:login called');
        return await authService.login(credentials);
    }));

    ipcMain.handle(channels.AUTH.LOGOUT, wrapHandler(async () => {
        console.log('IPC: auth:logout called');
        return authService.logout();
    }));

    ipcMain.handle(channels.AUTH.GET_CURRENT_USER, wrapHandler(async () => {
        console.log('IPC: auth:getCurrentUser called');
        return authService.getCurrentUser();
    }));

    ipcMain.handle(channels.MEKAN.GET_BY_PREFERENCES, wrapHandler(async (preferences) => {
        console.log('IPC: mekan:getByPreferences called', preferences);
        return mekanService.getByPreferences(preferences);
    }));

    ipcMain.handle(channels.MEKAN.GET_BY_ID, wrapHandler(async (id) => {
        console.log('IPC: mekan:getById called', id);
        return mekanService.getById(id);
    }));

    ipcMain.handle(channels.MEKAN.GET_TOP_RATED, wrapHandler(async (limit) => {
        console.log('IPC: mekan:getTopRated called', limit);
        return mekanService.getTopRated(limit);
    }));

    ipcMain.handle(channels.MEKAN.GET_CATEGORIES, wrapHandler(async () => {
        console.log('IPC: mekan:getCategories called');
        return mekanService.getCategories();
    }));

    ipcMain.handle(channels.MEKAN.ADD_COMMENT, wrapHandler(async (commentData) => {
        console.log('IPC: mekan:addComment called', commentData);
        return yorumService.add(commentData);
    }));

    ipcMain.handle(channels.MEKAN.GET_COMMENTS, wrapHandler(async (mekanId) => {
        console.log('IPC: mekan:getComments called', mekanId);
        return yorumService.getByMekanId(mekanId);
    }));

    ipcMain.handle(channels.FAVORITES.ADD, wrapHandler(async (mekanId) => {
        console.log('IPC: favorites:add called', mekanId);
        return favoritesService.add(mekanId);
    }));

    ipcMain.handle(channels.FAVORITES.REMOVE, wrapHandler(async (mekanId) => {
        console.log('IPC: favorites:remove called', mekanId);
        return favoritesService.remove(mekanId);
    }));

    ipcMain.handle(channels.FAVORITES.GET, wrapHandler(async () => {
        console.log('IPC: favorites:get called');
        return favoritesService.getAll();
    }));

    ipcMain.handle(channels.FAVORITES.IS_FAVORITE, wrapHandler(async (mekanId) => {
        console.log('IPC: favorites:isFavorite called', mekanId);
        return favoritesService.checkIsFavorite(mekanId);
    }));

    ipcMain.handle(channels.RECENT.ADD, wrapHandler(async (mekanId) => {
        console.log('IPC: recent:add called', mekanId);
        return recentService.add(mekanId);
    }));

    ipcMain.handle(channels.RECENT.GET, wrapHandler(async (limit) => {
        console.log('IPC: recent:get called', limit);
        return recentService.getAll(limit);
    }));

    ipcMain.handle(channels.SHELL.OPEN_EXTERNAL, wrapHandler(async (url) => {
        console.log('IPC: shell:openExternal called', url);
        if (url && (url.startsWith('http://') || url.startsWith('https://'))) {
            await shell.openExternal(url);
            return { success: true, data: null, error: null };
        }
        return { success: false, data: null, error: 'Geçersiz URL' };
    }));

    console.log('All IPC handlers registered successfully');
}

module.exports = {
    registerIpcHandlers
};
