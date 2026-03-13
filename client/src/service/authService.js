import api from "../api/axiosInstance";

export const registerUser = (userData) => {
    return api.post("/auth/register",userData);
};

export const loginUser = (userData) => {
    return api.post("/auth/login", userData);
};