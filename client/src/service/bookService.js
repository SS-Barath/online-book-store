import api from "../api/axiosInstance";

export const getAllBooks = async () => {
    const res = await api.get("/books");
    return res.data;
};

export const searchBooks = async(title) => {
    const res = await api.get(`/books/search?title=${title}`);
    return res.data;
};

export const filterBooks = async (minPrice, maxPrice, category) => {
    const res = await api.get(
        `/books/filter?minPrice=${minPrice}&maxPrice=${maxPrice}&category=${category}`);
    return res.data;
}