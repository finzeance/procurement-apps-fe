// src/services/auth/Logout.jsx
import api from "../../Api";

/**
 * Fungsi logout untuk memanggil endpoint backend /logout
 * @param {string} refreshToken - Refresh token yang disimpan di localStorage atau cookie
 * @returns {Promise<Object>} - Response dari backend
 */
export async function logout(refreshToken) {
    try {
        const response = await api.post(
            "/auth/logout",
            { refreshToken },
            { withCredentials: true } // penting agar cookie accessToken ikut dikirim
        );

        // Hapus token dari localStorage/sessionStorage (jika ada)
        localStorage.removeItem("username");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("accessToken");

        return response.data;
    } catch (error) {
        console.error("Logout error:", error);
        throw (
            error.response?.data ||
            new Error("Logout gagal, silakan coba lagi nanti.")
        );
    }
}
