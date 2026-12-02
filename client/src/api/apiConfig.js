const configuredApiUrl = import.meta.env.VITE_API_URL || "http://localhost:4000";
export const API_BASE_URL = `${configuredApiUrl.replace(/\/+$/, "").replace(/\/api$/i, "")}/api`;

const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");

export const getImageUrl = (imagePath) => {
    if (!imagePath) return "";
    if (/^https?:\/\//i.test(imagePath)) return imagePath;

    return `${API_ORIGIN}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`;
};