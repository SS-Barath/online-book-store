import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/',
    headers: {
        'Content-Type': 'application/json',
    }
});

//Add token to requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if(token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
)

//Handle the response errors
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if(error.response?.status === 401) {
            localStorage.removeItem('token');
            window.location.href = '/signin';
        }

        if(error.response?. status === 403){
            console.error('Access Denied');
        }

        return Promise.reject(error);
    }
)

export default api;


