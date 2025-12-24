'use server';

import { cookies } from 'next/headers';
import { api } from '@/api/apiClient';
import { EntityType } from '@/types/entityType';

export const isEntityLikedByUser = async (
  entityType: EntityType,
  entityId: string,
) => {
  const cookieHeaders = await cookies();
  const queryParams = new URLSearchParams();
  if (entityType !== undefined && entityId !== undefined)
    queryParams.append(`${entityType}Id`, entityId);

  const queryString = queryParams.toString();
  const url = `/v1/reactions/is-reacted-by-user${queryString ? `?${queryString}` : ''}`;

  const response = await api.get<boolean>(url, {
    headers: {
      Cookie: cookieHeaders.toString(),
    },
  });
  return response.data;
};
