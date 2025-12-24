'use server';

import { api } from '@/api/apiClient';
import { getUserIdFromAccessToken } from '@/utils/getUserId';
import { cookies } from 'next/headers';
import { UserProps } from '@/types/suggestionUserProps';

export const getUser = async () => {
  const cookieHeaders = await cookies();
  const userId = await getUserIdFromAccessToken();
  const response = await api.get<UserProps>(`/v1/users/${userId}`, {
    headers: {
      Cookie: cookieHeaders.toString(),
    },
  });
  return response.data;
};
