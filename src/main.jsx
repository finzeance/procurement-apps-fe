import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { MantineProvider } from '@mantine/core'
import App from './App'
import Login from './services/auth/Login'
import Dashboard from './layouts/DashboardLayout'
import RegisterForm from './pages/RegisterForm'
import UserTable from './pages/UserTable'
import UserDetailPage from './pages/UserDetail'

ReactDOM.createRoot(document.getElementById("root")).render(
  <MantineProvider withGlobalStyles withNormalizeCSS>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/register-form" element={<RegisterForm />} />
        <Route path="/manage-user" element={<UserTable />} />
        <Route path="/users/:id" element={<UserDetailPage />} />
      </Routes>
    </BrowserRouter>
  </MantineProvider>
);
