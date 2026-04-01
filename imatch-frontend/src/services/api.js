import axios from 'axios';

const API_URL = 'http://localhost:5001/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests if it exists
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth
export const signup = (email, password) => api.post('/auth/signup', { email, password });
export const login = (email, password) => api.post('/auth/login', { email, password });

// User
export const getProfile = () => api.get('/user/profile');
export const updateProfile = (data) => api.put('/user/profile', data);
export const getMatches = () => api.get('/user/matches');
export const getInterests = () => api.get('/user/interests');

// Chat
export const getChatMatches = () => api.get('/chat/matches');
export const getMessages = (userId) => api.get(`/chat/messages/${userId}`);
export const sendMessage = (receiverId, content) => api.post(`/chat/message/${receiverId}`, { content });
export const createMatch = (userId) => api.post(`/chat/match/${userId}`);
export const endMatch = (matchId, rating, comment) => api.post(`/chat/end-match/${matchId}`, { rating, comment });

export default api;