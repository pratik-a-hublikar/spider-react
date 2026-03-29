import API_BASE_URL from '../config/config.js';

export const API_PATHS = {
    AUTH_LOGIN: `${API_BASE_URL}/auth/login`,
    AUTH_LOGOUT: `${API_BASE_URL}/auth/logout`,
    AUTH_REGISTER: `${API_BASE_URL}/auth/register`,
    USERS_GET: `${API_BASE_URL}/users`,
    USERS_UPDATE: `${API_BASE_URL}/users/update`,
    USERS_DELETE: `${API_BASE_URL}/users/delete`,
    POSTS_GET: `${API_BASE_URL}/posts`,
    POSTS_CREATE: `${API_BASE_URL}/posts/create`,
    POSTS_UPDATE: `${API_BASE_URL}/posts/update`,
    POSTS_DELETE: `${API_BASE_URL}/posts/delete`,
};