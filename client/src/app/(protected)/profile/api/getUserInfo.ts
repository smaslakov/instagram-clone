'use server';

import { api } from '@/api/apiClient';
import { cookies } from 'next/headers';
import { UserInfoResponse } from '@/app/(protected)/profile/types/userInfoResponse';

export async function getUserInfo(id: string) {
  const cookieHeaders = await cookies();
  const userResponse = await api.get<UserInfoResponse>(`/v1/users/${id}`, {
    headers: {
      Cookie: cookieHeaders.toString(),
    },
  });
  return userResponse.data;
}
