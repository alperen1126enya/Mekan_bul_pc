module.exports = {
    AUTH: {
        REGISTER: 'auth:register',
        LOGIN: 'auth:login',
        LOGOUT: 'auth:logout',
        GET_CURRENT_USER: 'auth:getCurrentUser'
    },
    MEKAN: {
        GET_BY_PREFERENCES: 'mekan:getByPreferences',
        GET_BY_ID: 'mekan:getById',
        GET_TOP_RATED: 'mekan:getTopRated',
        GET_CATEGORIES: 'mekan:getCategories',
        ADD_COMMENT: 'mekan:addComment',
        GET_COMMENTS: 'mekan:getComments'
    },
    FAVORITES: {
        ADD: 'favorites:add',
        REMOVE: 'favorites:remove',
        GET: 'favorites:get',
        IS_FAVORITE: 'favorites:isFavorite'
    },
    RECENT: {
        ADD: 'recent:add',
        GET: 'recent:get'
    },
    WINDOW: {
        MINIMIZE: 'window:minimize',
        MAXIMIZE: 'window:maximize',
        CLOSE: 'window:close',
        IS_MAXIMIZED: 'window:isMaximized',
        MAXIMIZED: 'window:maximized'
    },
    SHELL: {
        OPEN_EXTERNAL: 'shell:openExternal'
    }
};
