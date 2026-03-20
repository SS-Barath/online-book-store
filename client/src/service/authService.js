import api from "../api/axiosInstance";

export const registerUser = (userData) => {
    return api.post("/auth/register",userData);
};

export const loginUser = (userData) => {
    return api.post("/auth/login", userData);
};

export const updateProfile = async (data) => {
    const res = await api.put("/auth/profile",data);
    return res.data;
};

export const verifyCurrentPassword = async (data) => {
    const res = await api.post("/auth/verify-password",data);
    return res.data;
};

export const updatePassword = async (data) => {
    const res = await api.put("/auth/update-password",data);
    return res.data;
};

export const getCurrentUser = async () => {
    const res = await api.get("/auth/current-user");
    return res.data;
};