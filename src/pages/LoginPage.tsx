import React from "react";
import { useNavigate } from "react-router-dom";
import LoginFormHeader from "../components/auth/LoginFormHeader";
import LoginForm from "../components/auth/LoginForm";
import { useAuth } from "../hooks/useAuth";
import "../components/styles/auth.css";

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, loading, error, setError } = useAuth();

  const handleSubmit = async (credentials: {
    email: string;
    password: string;
    remember: boolean;
  }): Promise<void> => {
    const result = await login(credentials);
    if (result.success) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <LoginFormHeader />
        <LoginForm
          onSubmit={handleSubmit}
          loading={loading}
          error={error}
          onClearError={() => setError(null)}
        />
        <p className="login-footer">
          ReceiptIQ Admin System · Secured Access Only
        </p>
      </div>
    </div>
  );
};

export default LoginPage;