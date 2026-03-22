import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add interceptor to attach token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export const authService = {
    login: (credentials) => api.post('/auth/login', credentials),
    register: (userData) => api.post('/auth/register', userData)
};

export const trainService = {
    search: (source, destination, date) =>
        api.get(`/trains/search?source=${source}&destination=${destination}&date=${date}`),
    getAvailability: (id, scheduleId) =>
        api.get(`/trains/${id}/availability?scheduleId=${scheduleId}`)
};

export const bookingService = {
    create: (bookingData) => api.post('/bookings/create', bookingData),
    cancel: (id) => api.post(`/bookings/${id}/cancel`),
    getUserBookings: () => api.get('/bookings/user')
};

export default api;
