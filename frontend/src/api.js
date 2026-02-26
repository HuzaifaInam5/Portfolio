import axios from 'axios';

const API_BASE = 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_BASE,
    headers: { 'Content-Type': 'application/json' },
});

export const getPortfolioData = () => api.get('/portfolio/');
export const submitContact = (data) => api.post('/contact/', data);

export default api;
