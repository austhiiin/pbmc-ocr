import React from "react";
import "../../styles/auth.css";

const LoginFormHeader: React.FC = () => {
  return (
    <div className="login-header">
      <div className="login-logo">
        <span className="logo-icon">⬡</span>
        <span className="logo-text">ReceiptIQ</span>
      </div>
      <h1 className="login-title">Welcome back</h1>
      <p className="login-subtitle">Sign in to your admin dashboard</p>
    </div>
  );
};

export default LoginFormHeader;