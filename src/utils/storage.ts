import { MockUser } from "../mock/authMock";

const TOKEN_KEY = "riq_auth_token";
const USER_KEY = "riq_auth_user";

export const saveSession = (token: string, user: MockUser): void => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const getToken = (): string | null => localStorage.getItem(TOKEN_KEY);

export const getUser = (): MockUser | null => {
  const user = localStorage.getItem(USER_KEY);
  return user ? (JSON.parse(user) as MockUser) : null;
};

export const clearSession = (): void => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

export const isAuthenticated = (): boolean => !!getToken();