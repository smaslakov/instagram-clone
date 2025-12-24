'use server';

import { API_URL } from '@/constants';
import { cookies } from 'next/headers';
import { api } from '@/api/apiClient';

export async function validateAccessToken() {
  const cookieHeaders = await cookies();
  return api.post(
    `${API_URL}/auth/validate-access`,
    {},
    {
      headers: {
        Cookie: cookieHeaders.toString(),
      },
    },
  );
}
