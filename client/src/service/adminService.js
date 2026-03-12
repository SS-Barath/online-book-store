import api from "../api/axiosInstance";

export const getDashboardStatus = async () => {
    const res = await api.get("/admin/dashboard");
    return res.data;
}