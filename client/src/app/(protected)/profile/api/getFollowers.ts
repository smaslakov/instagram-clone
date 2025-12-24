'use server';

import { cookies } from 'next/headers';
import { api } from '@/api/apiClient';
import { UserProps } from '@/types/suggestionUserProps';

export const getFollowers = async () => {
  const cookieHeaders = await cookies();
  const response = await api.get<UserProps[]>('/v1/follows/followers', {
    headers: {
      Cookie: cookieHeaders.toString(),
    },
  });

  return response.data;
};
