import { API_URL } from '@/constants';
import { api } from '@/api/apiClient';

export async function signIn(
  password: string,
  username?: string,
  email?: string,
) {
  return api.post<void>(`${API_URL}/auth/sign-in`, {
    username,
    email,
    password,
  });
}
