import React from "react";
import "../../styles/layout.css";

interface SidebarNavItemProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  isCollapsed: boolean;
  onClick: () => void;
}

const SidebarNavItem: React.FC<SidebarNavItemProps> = ({
  icon,
  label,
  isActive,
  isCollapsed,
  onClick,
}) => {
  return (
    <button
      className={`nav-item ${isActive ? "active" : ""}`}
      onClick={onClick}
      title={isCollapsed ? label : undefined}
    >
      <span className="nav-icon">{icon}</span>
      <span className="nav-label">{label}</span>
      {isCollapsed && <span className="nav-tooltip">{label}</span>}
    </button>
  );
};

export default SidebarNavItem;