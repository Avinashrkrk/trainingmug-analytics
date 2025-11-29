export interface User {
  name: string;
  email: string;
  role: 'ROLE_ADMIN' | 'ROLE_EMPLOYEE' | 'USER';
}

export interface AuthResponse {
  jwt: {
    accessToken: string;
    refreshToken: string;
  };
  user: User;
}

export interface LoginPayload {
  email: string;
  password?: string;
}
