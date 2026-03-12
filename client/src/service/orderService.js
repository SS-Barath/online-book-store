import api from "../api/axiosInstance";

export const getUserOrders = async () => {
    const res = await api.get("/orders/my-orders");
    return res.data;
};

export const placeOrder = async () => {
    const res = await api.post("/orders/place-order");
    return res.data;
};