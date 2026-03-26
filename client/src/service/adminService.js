import api from "../api/axiosInstance";

export const createAdmin = async (data) => {
    const res = await api.post("/admin/create-admin",data);
    return res.data;
};

export const getDashboardStatus = async () => {
    const res = await api.get("/admin/dashboard");
    return res.data;
};

export const getAllUsers = async () => {
    const res = await api.get("/admin/users");
    return res.data;
};

export const deleteUser = async (id) => {
    const res = await api.delete(`/admin/users/${id}`);
    return res.data;
};

/**
 * Reset password using token from email
 * @param {string} token - The reset token sent through email
 * @param {string} password - The new password to set
 */

export const resetPassword = async(token, password) => {
    const res = await api.post(`/admin/reset-password/${token}`, {password});
    return res.data;
}