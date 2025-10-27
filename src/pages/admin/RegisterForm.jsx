import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import api from "../../Api";
import DashboardLayout from "../../layouts/DashboardAdminLayout";
import "../../styles/RegisterForm.css";
import "../../styles/GlobalDashboard.css";

export default function RegisterForm() {
    const [loading, setLoading] = useState(false);
    const [roles, setRoles] = useState([]);

    useEffect(() => {
        const fetchRoles = async () => {
            try {
                const res = await api.get("/users/roles/non-admin");
                setRoles(res.data);
            } catch (err) {
                console.error("Gagal load role:", err);
                toast.error("Gagal load role dari server");
            }
        };
        fetchRoles();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.target);
        const payload = Object.fromEntries(formData.entries());

        const required = [
            { key: "username", label: "Username" },
            { key: "password", label: "Password" },
            { key: "role", label: "Role" },
        ];

        for (const f of required) {
            if (!payload[f.key]?.trim()) {
                return showError(`Kolom '${f.label}' wajib diisi.`);
            }
        }

        if (payload.password.length < 8)
            return showError("Password minimal 8 karakter.");

        try {
            const res = await api.post("/register", payload);
            toast.success(res.data.message || "Registrasi berhasil!");
            e.target.reset();
        } catch (err) {
            toast.error("Kesalahan: " + (err.response?.data?.message || err.message));
        } finally {
            setLoading(false);
        }
    };

    const showError = (msg) => {
        toast.error(msg);
        setLoading(false);
    };

    return (
        <DashboardLayout>
            <div className="register-wrapper">
                <motion.div
                    className="register-card card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                        <h1>👤 Registrasi Pengguna</h1>
                        <p className="note">
                            Isi data di bawah ini lalu klik <strong>Submit</strong>. Kolom bertanda * wajib diisi.
                        </p>

                        <form onSubmit={handleSubmit}>
                            <div>
                                <label>Username *</label>
                                <input name="username" type="text" placeholder="Masukkan username" />
                            </div>

                            <div>
                                <label>Password *</label>
                                <input
                                    name="password"
                                    type="password"
                                    placeholder="Password minimal 8 karakter"
                                />
                            </div>

                            <div>
                                <label>Role *</label>
                                <select name="role">
                                    <option value="">-- Pilih Role --</option>
                                    {roles.map((r, i) => (
                                        <option key={i} value={r}>
                                            {r}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="actions">
                                <motion.button
                                    type="submit"
                                    disabled={loading}
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                >
                                    {loading ? "⏳ Mengirim..." : "🚀 Submit"}
                                </motion.button>
                                <motion.button
                                    type="reset"
                                    className="secondary"
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                >
                                    🔄 Reset
                                </motion.button>
                            </div>
                        </form>
                    </motion.div>
            </div>
        </DashboardLayout>
    );
}
