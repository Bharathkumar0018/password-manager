import axios from "axios";

const api = axios.create({
    baseURL: "https://password-manager-backend-d41q.onrender.com"
});


// Automatically attach JWT token to every request
api.interceptors.request.use(

    (config) => {

        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },

    (error) => {
        return Promise.reject(error);
    }

);

export default api;