import React, { useState } from "react";
import "../styles/auth.css";

interface LoginFormProps {
  onSubmit: (credentials: { email: string; password: string; remember: boolean }) => void;
  loading: boolean;
  error: string | null;
  onClearError: () => void;
}

interface EyeIconProps {
  open: boolean;
}

const EyeIcon: React.FC<EyeIconProps> = ({ open }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    {open ? (
      <>
        <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </>
    ) : (
      <>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </>
    )}
  </svg>
);

const LoginForm: React.FC<LoginFormProps> = ({ onSubmit, loading, error, onClearError }) => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [remember, setRemember] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    onSubmit({ email, password, remember });
  };

  return (
    <form className="login-form" onSubmit={handleSubmit} noValidate>
      {error && (
        <div className="login-error" role="alert">
          <span className="error-dot" />
          {error}
          <button className="error-dismiss" onClick={onClearError} type="button">✕</button>
        </div>
      )}

      <div className={`form-group ${focused === "email" ? "focused" : ""}`}>
        <label className="form-label" htmlFor="email">EMAIL ADDRESS</label>
        <input
          id="email"
          type="email"
          className="form-input"
          value={email}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
          onFocus={() => setFocused("email")}
          onBlur={() => setFocused(null)}
          placeholder="admin@receiptiq.com"
          autoComplete="email"
          required
        />
      </div>

      <div className={`form-group ${focused === "password" ? "focused" : ""}`}>
        <label className="form-label" htmlFor="password">PASSWORD</label>
        <div className="input-wrapper">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            className="form-input"
            value={password}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
            onFocus={() => setFocused("password")}
            onBlur={() => setFocused(null)}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
          />
          <button
            type="button"
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
            tabIndex={-1}
          >
            <EyeIcon open={showPassword} />
          </button>
        </div>
      </div>

      <div className="form-row">
        <label className="remember-label">
          <input
            type="checkbox"
            className="remember-checkbox"
            checked={remember}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setRemember(e.target.checked)}
          />
          <span className="custom-checkbox" />
          <span className="remember-text">Remember me</span>
        </label>
        <a href="#" className="forgot-link">Forgot password?</a>
      </div>

      <button
        type="submit"
        className={`login-btn ${loading ? "loading" : ""}`}
        disabled={loading}
      >
        {loading ? <span className="btn-spinner" /> : "Sign In"}
      </button>
    </form>
  );
};

export default LoginForm;