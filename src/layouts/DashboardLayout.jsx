import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Navbar, Nav } from "react-bootstrap";
import {
    FaBars,
    FaTimes,
    FaHome,
    FaClipboardList,
    FaUser,
    FaSignOutAlt,
} from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";
import { logout } from "../services/auth/Logout";
import "../styles/GlobalDashboard.css"; // gunakan CSS yang sudah kamu tulis

export default function DashboardLayout({ children }) {
    const [isOpen, setIsOpen] = useState(true);

    const toggleSidebar = () => setIsOpen(!isOpen);

    const handleLogout = async () => {
        const refreshToken = localStorage.getItem("refreshToken");

        try {
            if (!refreshToken) {
                toast.error("Refresh token tidak ditemukan.");
                return;
            }

            const res = await logout(refreshToken);
            toast.success(res.message || "Logout berhasil");

            setTimeout(() => {
                window.location.href = "/login";
            }, 1000);
        } catch (err) {
            toast.error(err.message || "Logout gagal.")
        }
        // window.location.href = "/login";
    };

    return (
        <div className="dashboard-layout">
            {/* 🟩 Sidebar */}
            <aside
                className={`sidebar bg-success text-white d-flex flex-column p-3 ${isOpen ? "open" : "collapsed"
                    }`}
            >
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h4 className="fw-bold m-0">BNI Procurement Portal</h4>
                    <button
                        className="btn btn-sm text-white border-0 d-md-none"
                        onClick={toggleSidebar}
                    >
                        <FaTimes size={18} />
                    </button>
                </div>

                <Nav className="flex-column gap-2 flex-grow-1">
                    <Nav.Link
                        href="#"
                        className="text-white d-flex align-items-center gap-2 nav-item"
                    >
                        <FaHome /> {isOpen && <span>Dashboard</span>}
                    </Nav.Link>
                    <Nav.Link
                        href="#"
                        className="text-white d-flex align-items-center gap-2 nav-item"
                    >
                        <FaClipboardList /> {isOpen && <span>Pengadaan</span>}
                    </Nav.Link>
                    <Nav.Link
                        href="/manage-user"
                        className="text-white d-flex align-items-center gap-2 nav-item"
                    >
                        <FaUser /> {isOpen && <span>Kelola User</span>}
                    </Nav.Link>
                    <div className="mt-auto">
                        <Nav.Link
                            onClick={handleLogout}
                            className="text-white d-flex align-items-center gap-2 nav-item"
                        >
                            <FaSignOutAlt /> {isOpen && <span>Logout</span>}
                        </Nav.Link>
                    </div>
                </Nav>
            </aside>

            {/* 🟠 Main Area */}
            <div className={`main-content ${isOpen ? "shifted" : "collapsed"}`}>
                {/* Header */}
                <Navbar
                    fixed="top"
                    bg="light"
                    className="shadow-sm px-3 d-flex align-items-center"
                    style={{ height: "60px", zIndex: 998 }}
                >
                    <button
                        className="btn btn-outline-success me-3 d-md-none"
                        onClick={toggleSidebar}
                    >
                        <FaBars />
                    </button>
                    <Navbar.Brand className="fw-semibold text-success m-0">
                        Dashboard
                    </Navbar.Brand>
                </Navbar>

                {/* Konten utama */}
                <div className="content-area">
                    <Container fluid className="pt-4 mt-5">
                        {children}
                    </Container>
                </div>
                <Toaster position="top-right" reverseOrder={false} />
            </div>
        </div>
    );
}
