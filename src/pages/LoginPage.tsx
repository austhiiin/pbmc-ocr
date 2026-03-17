import React from "react";
import { useNavigate } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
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
    toast.success("Welcome back!");
    navigate("/dashboard");
  } else {
    toast.error("Invalid email or password.");
  }
};

  return (
  <div className="login-page">
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "#FFFFFF",
          color: "#0D1F0D",
          border: "1px solid #D4E4D4",
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "14px",
        },
        success: {
          iconTheme: { primary: "#1DB954", secondary: "#FFFFFF" },
        },
        error: {
          iconTheme: { primary: "#E53E3E", secondary: "#FFFFFF" },
        },
      }}
    />
    <div className="login-card">
        <LoginFormHeader />
        <LoginForm
  onSubmit={handleSubmit}
  loading={loading}
/>
        <p className="login-footer">
          ReceiptIQ Admin System · Secured Access Only
        </p>
      </div>
    </div>
  );
};

export default LoginPage;