'use server';

import { api } from '@/api/apiClient';
import { cookies } from 'next/headers';

type MutualFollowersResponse = {
  count: number;
};
export const getMutualFollowersNumber = async (id: string) => {
  const cookieHeaders = await cookies();
  const response = await api.get<MutualFollowersResponse>(
    `/v1/follows/mutual-followers/${id}`,
    {
      headers: {
        Cookie: cookieHeaders.toString(),
      },
    },
  );

  return response.data;
};
