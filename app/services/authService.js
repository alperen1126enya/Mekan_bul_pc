const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const {
    createUser,
    findUserByEmail,
    findUserByUsername,
    findUserById,
    createSession,
    findSessionByToken,
    deleteSession,
    cleanupExpiredSessions
} = require('../database/queries');

let currentSession = null;

async function register({ username, email, password }) {
    try {
        if (!username || !email || !password) {
            return { success: false, data: null, error: 'Tüm alanları doldurun' };
        }

        if (username.length < 3) {
            return { success: false, data: null, error: 'Kullanıcı adı en az 3 karakter olmalı' };
        }

        if (password.length < 6) {
            return { success: false, data: null, error: 'Şifre en az 6 karakter olmalı' };
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return { success: false, data: null, error: 'Geçerli bir e-posta adresi girin' };
        }

        const existingEmail = findUserByEmail(email);
        if (existingEmail) {
            return { success: false, data: null, error: 'Bu e-posta adresi zaten kayıtlı' };
        }

        const existingUsername = findUserByUsername(username);
        if (existingUsername) {
            return { success: false, data: null, error: 'Bu kullanıcı adı zaten alınmış' };
        }

        const salt = await bcrypt.genSalt(10);
        const password_hash = await bcrypt.hash(password, salt);

        const user = createUser({ username, email, password_hash });

        console.log(`User registered successfully: ${username}`);
        return {
            success: true,
            data: { id: user.id, username: user.username, email: user.email },
            error: null
        };
    } catch (error) {
        console.error('Registration error:', error);
        return { success: false, data: null, error: 'Kayıt sırasında bir hata oluştu' };
    }
}

async function login({ email, password }) {
    try {
        if (!email || !password) {
            return { success: false, data: null, error: 'E-posta ve şifre gerekli' };
        }

        const user = findUserByEmail(email);
        if (!user) {
            return { success: false, data: null, error: 'E-posta veya şifre hatalı' };
        }

        const isValidPassword = await bcrypt.compare(password, user.password_hash);
        if (!isValidPassword) {
            return { success: false, data: null, error: 'E-posta veya şifre hatalı' };
        }

        cleanupExpiredSessions();

        const token = uuidv4();
        const expires_at = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

        createSession({ user_id: user.id, token, expires_at });

        currentSession = {
            token,
            userId: user.id,
            username: user.username,
            email: user.email
        };

        console.log(`User logged in: ${user.username}`);
        return {
            success: true,
            data: {
                token,
                user: { id: user.id, username: user.username, email: user.email }
            },
            error: null
        };
    } catch (error) {
        console.error('Login error:', error);
        return { success: false, data: null, error: 'Giriş sırasında bir hata oluştu' };
    }
}

function logout() {
    try {
        if (currentSession && currentSession.token) {
            deleteSession(currentSession.token);
        }
        currentSession = null;
        console.log('User logged out');
        return { success: true, data: null, error: null };
    } catch (error) {
        console.error('Logout error:', error);
        return { success: false, data: null, error: 'Çıkış sırasında bir hata oluştu' };
    }
}

function getCurrentUser() {
    try {
        if (!currentSession) {
            return { success: false, data: null, error: 'Oturum bulunamadı' };
        }

        const session = findSessionByToken(currentSession.token);
        if (!session) {
            currentSession = null;
            return { success: false, data: null, error: 'Oturum süresi dolmuş' };
        }

        return {
            success: true,
            data: {
                id: session.user_id,
                username: session.username,
                email: session.email
            },
            error: null
        };
    } catch (error) {
        console.error('Get current user error:', error);
        return { success: false, data: null, error: 'Kullanıcı bilgisi alınamadı' };
    }
}

function isAuthenticated() {
    return currentSession !== null;
}

function getCurrentUserId() {
    return currentSession ? currentSession.userId : null;
}

module.exports = {
    register,
    login,
    logout,
    getCurrentUser,
    isAuthenticated,
    getCurrentUserId
};
