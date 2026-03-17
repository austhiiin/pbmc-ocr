import React from "react";
import SidebarNavItem from "./SidebarNavItem";
import SidebarFooter from "./SidebarFooter"
import "../../styles/layout.css";

export type NavPage = "dashboard" | "companies" | "audit-log";

interface SidebarProps {
  activePage: NavPage;
  isCollapsed: boolean;
  onNavigate: (page: NavPage) => void;
  onToggle: () => void;
  onLogout: () => void;
  userName: string;
  userRole: string;
}

const DashboardIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
  </svg>
);

const CompaniesIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const AuditLogIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
);

const ChevronLeftIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const ChevronRightIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const NAV_ITEMS: { id: NavPage; label: string; icon: React.ReactNode }[] = [
  { id: "dashboard",  label: "Dashboard",  icon: <DashboardIcon /> },
  { id: "companies",  label: "Companies",  icon: <CompaniesIcon /> },
  { id: "audit-log",  label: "Audit Log",  icon: <AuditLogIcon /> },
];

const Sidebar: React.FC<SidebarProps> = ({
  activePage,
  isCollapsed,
  onNavigate,
  onToggle,
  onLogout,
  userName,
  userRole,
}) => {
  return (
    <aside className={`sidebar ${isCollapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        {!isCollapsed && (
          <a className="sidebar-brand" href="#">
            <div className="brand-hex" />
            <span className="brand-name">ReceiptIQ</span>
          </a>
        )}
        <button className="sidebar-toggle" onClick={onToggle} aria-label="Toggle sidebar">
          {isCollapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
        </button>
      </div>

      <nav className="sidebar-nav">
        <span className="nav-section-label">MAIN MENU</span>
        {NAV_ITEMS.map((item) => (
          <SidebarNavItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            isActive={activePage === item.id}
            isCollapsed={isCollapsed}
            onClick={() => onNavigate(item.id)}
          />
        ))}
      </nav>

      <SidebarFooter
        userName={userName}
        userRole={userRole}
        isCollapsed={isCollapsed}
        onLogout={onLogout}
      />
    </aside>
  );
};

export default Sidebar;