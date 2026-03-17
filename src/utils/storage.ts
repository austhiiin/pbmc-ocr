import { MockUser } from "../mock/authMock";

const TOKEN_KEY = "riq_auth_token";
const USER_KEY = "riq_auth_user";

export const saveSession = (token: string, user: MockUser, persist: boolean = false): void => {
  const storage = persist ? localStorage : sessionStorage;
  storage.setItem(TOKEN_KEY, token);
  storage.setItem(USER_KEY, JSON.stringify(user));
};

export const getToken = (): string | null =>
  localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY);

export const getUser = (): MockUser | null => {
  const user = localStorage.getItem(USER_KEY) ?? sessionStorage.getItem(USER_KEY);
  return user ? (JSON.parse(user) as MockUser) : null;
};

export const clearSession = (): void => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);
};

export const isAuthenticated = (): boolean => !!getToken();