'use server';

import { cookies } from 'next/headers';
import { EntityType } from '@/types/entityType';
import { api } from './apiClient';

export const addLikeByEntityId = async (
  entityType: EntityType,
  entityId: string,
) => {
  const cookieHeaders = await cookies();
  const queryParams = new URLSearchParams();
  if (entityType !== undefined && entityId !== undefined)
    queryParams.append(`${entityType}Id`, entityId);

  const queryString = queryParams.toString();
  const url = `/v1/reactions/${queryString ? `?${queryString}` : ''}`;

  const response = await api.post<void>(
    url,
    {
      reactionType: 'like',
    },
    {
      headers: {
        Cookie: cookieHeaders.toString(),
      },
    },
  );
  return response.data;
};
