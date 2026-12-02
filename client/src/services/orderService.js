import api from "../api/axiosInstance";

export const getUserOrders = async () => {
    const res = await api.get("/orders/my-orders");
    return res.data;
};

export const placeOrder = async (data) => {
    const res = await api.post("/orders/place-order",data);
    return res.data;
};

export const getAllOrders = async () => {
    const res = await api.get("/orders/admin/orders");
    return res.data;
};

export const updateOrderStatus = async (id, status) => {
    const res = await api.patch(`/orders/${id}/status`, {status});
    return res.data;
};

