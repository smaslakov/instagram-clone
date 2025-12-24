import { API_URL } from '@/constants';
import { api } from '@/api/apiClient';

export async function signUp(
  email: string,
  username: string,
  password: string,
  bio: string,
) {
  return api.post<void>(`${API_URL}/auth/sign-up`, {
    email,
    username,
    password,
    bio,
  });
}
