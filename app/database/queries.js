const { getDatabase, saveDatabase } = require('./db');

function getOne(query, params = []) {
    const db = getDatabase();
    const stmt = db.prepare(query);
    if (params.length > 0) {
        stmt.bind(params);
    }
    if (stmt.step()) {
        const columns = stmt.getColumnNames();
        const values = stmt.get();
        stmt.free();
        const result = {};
        columns.forEach((col, i) => {
            result[col] = values[i];
        });
        return result;
    }
    stmt.free();
    return null;
}

function getAll(query, params = []) {
    const db = getDatabase();
    const stmt = db.prepare(query);
    if (params.length > 0) {
        stmt.bind(params);
    }
    const results = [];
    const columns = stmt.getColumnNames();
    while (stmt.step()) {
        const values = stmt.get();
        const row = {};
        columns.forEach((col, i) => {
            row[col] = values[i];
        });
        results.push(row);
    }
    stmt.free();
    return results;
}

function run(query, params = []) {
    const db = getDatabase();
    db.run(query, params);
    saveDatabase();
    const lastId = db.exec('SELECT last_insert_rowid()');
    return {
        lastInsertRowid: lastId[0]?.values[0]?.[0] || 0,
        changes: db.getRowsModified()
    };
}

function createUser({ username, email, password_hash }) {
    try {
        const result = run(`
      INSERT INTO users (username, email, password_hash)
      VALUES (?, ?, ?)
    `, [username, email, password_hash]);
        return { id: result.lastInsertRowid, username, email };
    } catch (error) {
        console.error('Error creating user:', error);
        throw error;
    }
}

function findUserByEmail(email) {
    try {
        return getOne('SELECT * FROM users WHERE email = ?', [email]);
    } catch (error) {
        console.error('Error finding user by email:', error);
        throw error;
    }
}

function findUserByUsername(username) {
    try {
        return getOne('SELECT * FROM users WHERE username = ?', [username]);
    } catch (error) {
        console.error('Error finding user by username:', error);
        throw error;
    }
}

function findUserById(id) {
    try {
        return getOne('SELECT id, username, email, created_at FROM users WHERE id = ?', [id]);
    } catch (error) {
        console.error('Error finding user by id:', error);
        throw error;
    }
}

function createSession({ user_id, token, expires_at }) {
    try {
        run(`
      INSERT INTO sessions (user_id, token, expires_at)
      VALUES (?, ?, ?)
    `, [user_id, token, expires_at]);
        return { user_id, token, expires_at };
    } catch (error) {
        console.error('Error creating session:', error);
        throw error;
    }
}

function findSessionByToken(token) {
    try {
        return getOne(`
      SELECT s.*, u.username, u.email 
      FROM sessions s 
      JOIN users u ON s.user_id = u.id 
      WHERE s.token = ? AND s.expires_at > datetime('now')
    `, [token]);
    } catch (error) {
        console.error('Error finding session:', error);
        throw error;
    }
}

function deleteSession(token) {
    try {
        return run('DELETE FROM sessions WHERE token = ?', [token]);
    } catch (error) {
        console.error('Error deleting session:', error);
        throw error;
    }
}

function cleanupExpiredSessions() {
    try {
        return run("DELETE FROM sessions WHERE expires_at <= datetime('now')");
    } catch (error) {
        console.error('Error cleaning up sessions:', error);
        throw error;
    }
}

function getMekanlarByPreferences({ age, category, limit = 6 }) {
    try {
        let query = `
      SELECT * FROM mekanlar 
      WHERE age_min <= ? AND age_max >= ?
    `;
        const params = [age, age];

        if (category && category !== 'all' && category !== '') {
            query += ' AND category = ?';
            params.push(category);
        }

        query += ' ORDER BY rating DESC LIMIT ?';
        params.push(limit);

        return getAll(query, params);
    } catch (error) {
        console.error('Error getting mekanlar by preferences:', error);
        throw error;
    }
}

function getMekanById(id) {
    try {
        return getOne('SELECT * FROM mekanlar WHERE id = ?', [id]);
    } catch (error) {
        console.error('Error getting mekan by id:', error);
        throw error;
    }
}

function getTopRatedMekanlar(limit = 6) {
    try {
        return getAll('SELECT * FROM mekanlar ORDER BY rating DESC LIMIT ?', [limit]);
    } catch (error) {
        console.error('Error getting top rated mekanlar:', error);
        throw error;
    }
}

function getAllCategories() {
    try {
        const results = getAll('SELECT DISTINCT category FROM mekanlar ORDER BY category');
        return results.map(row => row.category);
    } catch (error) {
        console.error('Error getting categories:', error);
        throw error;
    }
}

function updateMekanRating(mekanId) {
    try {
        const result = getOne('SELECT AVG(rating) as avg_rating FROM yorumlar WHERE mekan_id = ?', [mekanId]);
        const avgRating = result?.avg_rating || 0;

        run('UPDATE mekanlar SET rating = ? WHERE id = ?', [avgRating, mekanId]);

        return avgRating;
    } catch (error) {
        console.error('Error updating mekan rating:', error);
        throw error;
    }
}

function addComment({ mekan_id, user_id, rating, comment }) {
    try {
        const result = run(`
      INSERT INTO yorumlar (mekan_id, user_id, rating, comment)
      VALUES (?, ?, ?, ?)
    `, [mekan_id, user_id, rating, comment]);

        updateMekanRating(mekan_id);

        return { id: result.lastInsertRowid, mekan_id, user_id, rating, comment };
    } catch (error) {
        console.error('Error adding comment:', error);
        throw error;
    }
}

function getCommentsByMekanId(mekanId) {
    try {
        return getAll(`
      SELECT y.*, u.username 
      FROM yorumlar y 
      JOIN users u ON y.user_id = u.id 
      WHERE y.mekan_id = ? 
      ORDER BY y.created_at DESC
    `, [mekanId]);
    } catch (error) {
        console.error('Error getting comments:', error);
        throw error;
    }
}

function addFavorite({ user_id, mekan_id }) {
    try {
        run(`
      INSERT OR IGNORE INTO favorites (user_id, mekan_id)
      VALUES (?, ?)
    `, [user_id, mekan_id]);
        return { user_id, mekan_id };
    } catch (error) {
        console.error('Error adding favorite:', error);
        throw error;
    }
}

function removeFavorite({ user_id, mekan_id }) {
    try {
        return run('DELETE FROM favorites WHERE user_id = ? AND mekan_id = ?', [user_id, mekan_id]);
    } catch (error) {
        console.error('Error removing favorite:', error);
        throw error;
    }
}

function getFavoritesByUserId(userId) {
    try {
        return getAll(`
      SELECT m.* 
      FROM favorites f 
      JOIN mekanlar m ON f.mekan_id = m.id 
      WHERE f.user_id = ? 
      ORDER BY f.created_at DESC
    `, [userId]);
    } catch (error) {
        console.error('Error getting favorites:', error);
        throw error;
    }
}

function isFavorite({ user_id, mekan_id }) {
    try {
        const result = getOne('SELECT COUNT(*) as count FROM favorites WHERE user_id = ? AND mekan_id = ?', [user_id, mekan_id]);
        return (result?.count || 0) > 0;
    } catch (error) {
        console.error('Error checking favorite:', error);
        throw error;
    }
}

function addRecentView({ user_id, mekan_id }) {
    try {
        run('DELETE FROM recent_views WHERE user_id = ? AND mekan_id = ?', [user_id, mekan_id]);

        run(`
      INSERT INTO recent_views (user_id, mekan_id)
      VALUES (?, ?)
    `, [user_id, mekan_id]);

        const db = getDatabase();
        const countResult = getOne('SELECT COUNT(*) as cnt FROM recent_views WHERE user_id = ?', [user_id]);
        if (countResult && countResult.cnt > 20) {
            run(`
        DELETE FROM recent_views 
        WHERE user_id = ? AND id NOT IN (
          SELECT id FROM recent_views WHERE user_id = ? ORDER BY viewed_at DESC LIMIT 20
        )
      `, [user_id, user_id]);
        }

        return { user_id, mekan_id };
    } catch (error) {
        console.error('Error adding recent view:', error);
        throw error;
    }
}

function getRecentViewsByUserId(userId, limit = 10) {
    try {
        return getAll(`
      SELECT m.*, rv.viewed_at 
      FROM recent_views rv 
      JOIN mekanlar m ON rv.mekan_id = m.id 
      WHERE rv.user_id = ? 
      ORDER BY rv.viewed_at DESC 
      LIMIT ?
    `, [userId, limit]);
    } catch (error) {
        console.error('Error getting recent views:', error);
        throw error;
    }
}

module.exports = {
    createUser,
    findUserByEmail,
    findUserByUsername,
    findUserById,
    createSession,
    findSessionByToken,
    deleteSession,
    cleanupExpiredSessions,
    getMekanlarByPreferences,
    getMekanById,
    getTopRatedMekanlar,
    getAllCategories,
    updateMekanRating,
    addComment,
    getCommentsByMekanId,
    addFavorite,
    removeFavorite,
    getFavoritesByUserId,
    isFavorite,
    addRecentView,
    getRecentViewsByUserId
};
