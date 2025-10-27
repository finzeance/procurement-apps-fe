// src/pages/UserDetailPage.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import DashboardLayout from "../../layouts/DashboardAdminLayout";
import api from "../../Api";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../styles/UserDetail.css";

export default function UserDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [roles, setRoles] = useState([]);
    const [status, setStatus] = useState([]);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await api.get(`/users/id/${id}`);
                setUser(res.data);
            } catch (err) {
                console.error(err);
                toast.error("Gagal memuat data user");
            } finally {
                setLoading(false);
            }
        };

        const fetchRoles = async () => {
            try {
                const res = await api.get("/users/roles/non-admin");
                setRoles(res.data);
            } catch (err) {
                console.error(err);
            }
        };

        const fetchStatus = async () => {
            try {
                const res = await api.get("/users/status");
                setStatus(res.data);
            } catch (err) {
                console.error(err);
            }
        };

        fetchUser();
        fetchRoles();
        fetchStatus();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/users/id/${id}`, user);
            toast.success("✅ Data user berhasil diperbarui!");
            navigate(-1);
        } catch (err) {
            console.error(err);
            toast.error("❌ Gagal memperbarui user");
        }
    };

    if (loading)
        return (
            <DashboardLayout>
                <div className="container py-5 text-center">
                    <div className="spinner-border text-primary" role="status"></div>
                    <p className="mt-2 text-muted">Memuat data...</p>
                </div>
            </DashboardLayout>
        );

    if (!user)
        return (
            <DashboardLayout>
                <div className="container py-5 text-center text-danger">
                    User tidak ditemukan.
                </div>
            </DashboardLayout>
        );

    return (
        <DashboardLayout>
            <div className="container mt-4">
                <Toaster position="top-right" />
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="card shadow-sm p-4 rounded-3">
                        <h3 className="mb-4 fw-bold text-primary">👤 Detail User</h3>

                        <form onSubmit={handleSubmit}>
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label className="form-label">Username</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={user.username || ""}
                                        disabled
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">Role</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={user.role || ""}
                                        disabled
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">Status</label>
                                    <select
                                        name="status"
                                        value={user.status || ""}
                                        onChange={handleChange}
                                        className="form-select"
                                    >
                                        {status.map((st, idx) => (
                                            <option key={idx} value={st}>
                                                {st}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">Dibuat Pada</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={new Date(user.createdAt).toLocaleString("id-ID")}
                                        readOnly
                                    />
                                </div>
                            </div>

                            <div className="d-flex justify-content-end mt-4 gap-2">
                                <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>
                                    🔙 Kembali
                                </button>
                                <button type="submit" className="btn btn-success">
                                    💾 Simpan Perubahan
                                </button>
                            </div>
                        </form>
                    </div>
                </motion.div>
            </div>
        </DashboardLayout>
    );
}
