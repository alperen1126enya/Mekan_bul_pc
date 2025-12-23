const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    minimizeWindow: () => ipcRenderer.send('window:minimize'),
    maximizeWindow: () => ipcRenderer.send('window:maximize'),
    closeWindow: () => ipcRenderer.send('window:close'),
    isMaximized: () => ipcRenderer.invoke('window:isMaximized'),
    onMaximizedChange: (callback) => {
        ipcRenderer.on('window:maximized', (event, isMaximized) => callback(isMaximized));
    },
    register: (userData) => ipcRenderer.invoke('auth:register', userData),
    login: (credentials) => ipcRenderer.invoke('auth:login', credentials),
    logout: () => ipcRenderer.invoke('auth:logout'),
    getCurrentUser: () => ipcRenderer.invoke('auth:getCurrentUser'),
    getMekansByPreferences: (preferences) => ipcRenderer.invoke('mekan:getByPreferences', preferences),
    getMekanById: (id) => ipcRenderer.invoke('mekan:getById', id),
    getTopRatedMekanlar: (limit) => ipcRenderer.invoke('mekan:getTopRated', limit),
    getAllCategories: () => ipcRenderer.invoke('mekan:getCategories'),
    addComment: (commentData) => ipcRenderer.invoke('mekan:addComment', commentData),
    getComments: (mekanId) => ipcRenderer.invoke('mekan:getComments', mekanId),
    addFavorite: (mekanId) => ipcRenderer.invoke('favorites:add', mekanId),
    removeFavorite: (mekanId) => ipcRenderer.invoke('favorites:remove', mekanId),
    getFavorites: () => ipcRenderer.invoke('favorites:get'),
    isFavorite: (mekanId) => ipcRenderer.invoke('favorites:isFavorite', mekanId),
    addRecentView: (mekanId) => ipcRenderer.invoke('recent:add', mekanId),
    getRecentViews: (limit) => ipcRenderer.invoke('recent:get', limit),
    openExternal: (url) => ipcRenderer.invoke('shell:openExternal', url)
});

contextBridge.exposeInMainWorld('platform', {
    isMac: process.platform === 'darwin',
    isWindows: process.platform === 'win32',
    isLinux: process.platform === 'linux'
});
