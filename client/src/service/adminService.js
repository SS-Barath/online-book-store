import api from "../api/axiosInstance";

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