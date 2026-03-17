import React from "react";
import "../../styles/layout.css";

interface SidebarFooterProps {
  userName: string;
  userRole: string;
  isCollapsed: boolean;
  onLogout: () => void;
}

const LogoutIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

const SidebarFooter: React.FC<SidebarFooterProps> = ({
  userName,
  userRole,
  isCollapsed,
  onLogout,
}) => {
  const initials = userName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="sidebar-footer">
      <div className="user-info">
        <div className="user-avatar">{initials}</div>
        <div className="user-details">
          <p className="user-name">{userName}</p>
          <p className="user-role">{userRole}</p>
        </div>
      </div>
      <button className="logout-btn" onClick={onLogout}>
        <span className="nav-icon"><LogoutIcon /></span>
        <span className="logout-label">Logout</span>
        {isCollapsed && <span className="nav-tooltip">Logout</span>}
      </button>
    </div>
  );
};

export default SidebarFooter;