import '@testing-library/jest-dom';

global.window.electronAPI = {
    minimizeWindow: jest.fn(),
    maximizeWindow: jest.fn(),
    closeWindow: jest.fn(),
    isMaximized: jest.fn().mockResolvedValue(false),
    onMaximizedChange: jest.fn(),
    register: jest.fn(),
    login: jest.fn(),
    logout: jest.fn(),
    getCurrentUser: jest.fn().mockResolvedValue({ success: false, data: null }),
    getMekansByPreferences: jest.fn(),
    getMekanById: jest.fn(),
    getTopRatedMekanlar: jest.fn().mockResolvedValue({ success: true, data: [] }),
    getAllCategories: jest.fn().mockResolvedValue({ success: true, data: [] }),
    addComment: jest.fn(),
    getComments: jest.fn(),
    addFavorite: jest.fn(),
    removeFavorite: jest.fn(),
    getFavorites: jest.fn().mockResolvedValue({ success: true, data: [] }),
    isFavorite: jest.fn().mockResolvedValue({ success: true, data: false }),
    addRecentView: jest.fn(),
    getRecentViews: jest.fn().mockResolvedValue({ success: true, data: [] }),
    openExternal: jest.fn()
};

global.window.platform = {
    isMac: false,
    isWindows: true,
    isLinux: false
};
