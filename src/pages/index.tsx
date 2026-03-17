import React from "react";
import MainLayout from "../components/layouts/MainLayout";

export const DashboardPage: React.FC = () => (
  <MainLayout activePage="dashboard">
    <div className="page-header">
      <h1 className="page-title">Dashboard</h1>
      <p className="page-subtitle">Overview of your receipt processing activity</p>
    </div>
    <div className="page-placeholder">
      <div className="placeholder-icon">📊</div>
      <p>Dashboard content coming soon</p>
    </div>
  </MainLayout>
);

export const CompaniesPage: React.FC = () => (
  <MainLayout activePage="companies">
    <div className="page-header">
      <h1 className="page-title">Companies</h1>
      <p className="page-subtitle">Manage registered companies</p>
    </div>
    <div className="page-placeholder">
      <div className="placeholder-icon">🏢</div>
      <p>Companies content coming soon</p>
    </div>
  </MainLayout>
);

export const AuditLogPage: React.FC = () => (
  <MainLayout activePage="audit-log">
    <div className="page-header">
      <h1 className="page-title">Audit Log</h1>
      <p className="page-subtitle">Track all system activity and changes</p>
    </div>
    <div className="page-placeholder">
      <div className="placeholder-icon">📋</div>
      <p>Audit log content coming soon</p>
    </div>
  </MainLayout>
);