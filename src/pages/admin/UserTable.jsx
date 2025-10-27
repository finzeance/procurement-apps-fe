// src/pages/UserTable.jsx
import React, { useEffect } from "react";
import DashboardLayout from "../../layouts/DashboardAdminLayout";
import { Toaster, toast } from "react-hot-toast";
import api from "../../Api";
import "bootstrap/dist/css/bootstrap.min.css";
import "datatables.net-dt/css/dataTables.dataTables.css";
import $ from "jquery";
import "datatables.net-dt";

export default function UserTable() {
    useEffect(() => {
        // Inisialisasi DataTable
        const table = $("#userTable").DataTable({
            ajax: async function (data, callback) {
                try {
                    const res = await api.get("/users/non-admin");
                    callback({ data: res.data });
                } catch (err) {
                    console.error("Gagal fetch data user:", err);
                    toast.error("Gagal memuat data user dari server!");
                    callback({ data: [] });
                }
            },
            columns: [
                { data: "username", title: "Username" },
                { data: "role", title: "Role" },
                { data: "status", title: "Status" },
                {
                    data: "id",
                    title: "Action",
                    render: (id) => `
            <button class="btn btn-sm btn-warning view-btn" data-id="${id}">
              Detail
            </button>
          `,
                },
            ],
            responsive: true,
            language: {
                search: "Cari:",
                lengthMenu: "Tampilkan _MENU_ data",
                info: "Menampilkan _START_ - _END_ dari _TOTAL_ data",
                paginate: {
                    previous: "Sebelumnya",
                    next: "Berikutnya",
                },
            },
        });

        // Event tombol "Detail"
        $("#userTable").on("click", ".view-btn", function () {
            const id = $(this).data("id");
            toast(`Membuka detail user ID ${id}`);
            window.location.href = `/users/${id}`;
        });

        // Cleanup saat unmount
        return () => {
            table.destroy(true);
        };
    }, []);

    return (
        <DashboardLayout>
            <div className="container mt-4">
                <Toaster position="top-right" />

                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h2>👥 Daftar User</h2>
                    <button
                        className="btn btn-primary"
                        onClick={() => (window.location.href = "/register-form")}
                    >
                        ➕ Tambah User
                    </button>
                </div>

                <div className="card shadow-sm p-3 rounded-3">
                    <table
                        id="userTable"
                        className="table table-striped table-hover"
                        style={{ width: "100%" }}
                    ></table>
                </div>
            </div>
        </DashboardLayout>
    );
}
