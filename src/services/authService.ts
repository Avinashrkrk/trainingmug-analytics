import { EMPLOYEE } from '@/constants/endpoints';
import apiClient from '@/services/apiClient';
import { AuthResponse, LoginPayload } from '@/types/auth';

export const loginEmployee = async (credentials: LoginPayload) => {
  const { data } = await apiClient.post<AuthResponse>(EMPLOYEE.LOGIN_EMPLOYEE, credentials);
  return data;
};
