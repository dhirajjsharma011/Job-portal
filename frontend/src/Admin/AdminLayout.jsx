import React from 'react';
import AdminNav from './AdminNav';
import { Outlet } from 'react-router-dom';
import '../admincss/adminlayout.css';

export default function AdminLayout() {
  return (
    <div className="anv-admin-layout">
      <AdminNav />
      <div className="anv-main-content">
        <Outlet />
      </div>
    </div>
  );
}