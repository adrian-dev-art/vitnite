import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Admin secret should be provided by the admin user
// For now, we'll store it in sessionStorage after initial login
const getAdminSecret = () => sessionStorage.getItem('adminSecret');

const adminApi = axios.create({
    baseURL: `${API_BASE_URL}/admin`,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add interceptor to include admin secret in all requests
adminApi.interceptors.request.use((config) => {
    const secret = getAdminSecret();
    if (secret) {
        config.headers['x-admin-secret'] = secret;
    }
    return config;
});

// Analytics endpoints
export const getAnalytics = async () => {
    const response = await adminApi.get('/stats/overview');
    return response.data;
};

export const getUserGrowth = async () => {
    const response = await adminApi.get('/stats/growth');
    return response.data;
};

// User management endpoints
export const getUsers = async (page = 1, limit = 10, search = '') => {
    const response = await adminApi.get('/users', {
        params: { page, limit, search }
    });
    return response.data;
};

export const getUserDetails = async (id) => {
    const response = await adminApi.get(`/users/${id}`);
    return response.data;
};

export const updateUser = async (id, data) => {
    const response = await adminApi.patch(`/users/${id}`, data);
    return response.data;
};

// Database endpoints
export const getDatabaseStats = async () => {
    const response = await adminApi.get('/database/collections');
    return response.data;
};

export const getCollectionDocuments = async (collection, page = 1, limit = 10) => {
    const response = await adminApi.get(`/database/${collection}`, {
        params: { page, limit }
    });
    return response.data;
};

export const createDocument = async (collection, data) => {
    const response = await adminApi.post(`/database/${collection}`, data);
    return response.data;
};

export const updateDocument = async (collection, id, data) => {
    const response = await adminApi.put(`/database/${collection}/${id}`, data);
    return response.data;
};

export const deleteDocument = async (collection, id) => {
    const response = await adminApi.delete(`/database/${collection}/${id}`);
    return response.data;
};

// System endpoints
export const getApiLogs = async (limit = 50) => {
    const response = await adminApi.get('/logs', {
        params: { limit }
    });
    return response.data;
};

// Admin authentication
export const setAdminSecret = (secret) => {
    sessionStorage.setItem('adminSecret', secret);
};

export const clearAdminSecret = () => {
    sessionStorage.removeItem('adminSecret');
};

export const isAdminAuthenticated = () => {
    return !!getAdminSecret();
};

// Document Relations (for mind map)
export const getDocumentRelations = async (collection, id) => {
    const response = await adminApi.get(`/relations/${collection}/${id}`);
    return response.data;
};

