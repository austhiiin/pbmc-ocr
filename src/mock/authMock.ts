export interface MockUser {
  id: number;
  email: string;
  name: string;
  role: string;
  token: string;
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface LoginResponse {
  user: MockUser;
  token: string;
}

const MOCK_USERS: (MockUser & { password: string })[] = [
  {
    id: 1,
    email: "admin@receiptiq.com",
    password: "admin123",
    name: "Admin User",
    role: "admin",
    token: "mock-jwt-token-admin-xyz-123",
  },
];

export const mockLogin = ({ email, password }: LoginCredentials): Promise<LoginResponse> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = MOCK_USERS.find(
        (u) => u.email === email && u.password === password
      );
      if (user) {
        const { password: _, ...safeUser } = user;
        resolve({ user: safeUser, token: safeUser.token });
      } else {
        reject(new Error("Invalid email or password."));
      }
    }, 1000);
  });
};