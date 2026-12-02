import api from  "../api/axiosInstance";

export const getCartItem = async () => {
    const res = await api.get("/cart");
    return res.data;
};

export const addToCart = async (bookId, quantity=1) => {
    const res = await api.post("/cart", {bookId, quantity});
    return res.data;
};

export const removeCartItem = async (id) => {
    const res = await api.delete(`/cart/${id}`);
    return res.data;
};

export const updateCartItem = async (cartId, quantity) => {
    const res = await api.put(`/cart/${cartId}`, {quantity});
    return res.data;
};