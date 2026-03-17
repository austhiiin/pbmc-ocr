import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar, { NavPage } from "./Sidebar";
import FloatingUploadButton from "../upload/FloatingUploadButton";
import { clearSession, getUser } from "../../utils/storage";
import "../../styles/layout.css";

interface MainLayoutProps {
  children: React.ReactNode;
  activePage: NavPage;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children, activePage }) => {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);
  const navigate = useNavigate();
  const user = getUser();

  const handleNavigate = (page: NavPage): void => {
    navigate(`/${page}`);
  };

  const handleLogout = (): void => {
    clearSession();
    navigate("/login");
  };

  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        isCollapsed={isCollapsed}
        onNavigate={handleNavigate}
        onToggle={() => setIsCollapsed((prev) => !prev)}
        onLogout={handleLogout}
        userName={user?.name ?? "Admin User"}
        userRole={user?.role ?? "Administrator"}
      />
      <main className={`main-content ${isCollapsed ? "collapsed" : ""}`}>
        {children}
        <FloatingUploadButton />
      </main>
    </div>
  );
};

export default MainLayout;