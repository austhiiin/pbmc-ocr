import React from "react";
import "../../styles/dashboard.css";

interface StatCardProps {
  label: string;
  value: string;
  sub?: string;
  color: "green" | "blue" | "orange" | "purple";
  icon: React.ReactNode;
  loading?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, sub, color, icon, loading }) => {
  if (loading) {
    return (
      <div className={`stat-card ${color}`}>
        <div className="stat-card-top">
          <div className="skeleton" style={{ height: 10, width: 80, borderRadius: 4 }} />
          <div className="skeleton" style={{ height: 32, width: 32, borderRadius: 8 }} />
        </div>
        <div className="skeleton" style={{ height: 28, width: 100, borderRadius: 6 }} />
        <div className="skeleton" style={{ height: 10, width: 60, borderRadius: 4 }} />
      </div>
    );
  }

  return (
    <div className={`stat-card ${color}`}>
      <div className="stat-card-top">
        <span className="stat-label">{label}</span>
        <div className={`stat-icon ${color}`}>{icon}</div>
      </div>
      <div className="stat-value">{value}</div>
      {sub && <div className="stat-sub">{sub}</div>}
    </div>
  );
};

export default StatCard;