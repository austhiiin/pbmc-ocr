import { useState } from "react";
import { mockLogin, MockUser } from "../mock/authMock";
import { saveSession, clearSession } from "../utils/storage";

interface LoginCredentials {
  email: string;
  password: string;
  remember: boolean;
}

interface LoginResult {
  success: boolean;
  user?: MockUser;
  token?: string;
}

interface UseAuthReturn {
  login: (credentials: LoginCredentials) => Promise<LoginResult>;
  logout: () => void;
  loading: boolean;
  error: string | null;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
}

export const useAuth = (): UseAuthReturn => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const login = async ({ email, password, remember }: LoginCredentials): Promise<LoginResult> => {
    setLoading(true);
    setError(null);
    try {
      const { user, token } = await mockLogin({ email, password });
      if (remember) {
        saveSession(token, user);
      }
      return { success: true, user, token };
    } catch (err) {
      const message = err instanceof Error ? err.message : "An error occurred.";
      setError(message);
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  const logout = (): void => {
    clearSession();
  };

  return { login, logout, loading, error, setError };
};