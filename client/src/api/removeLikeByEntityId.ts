'use server';

import { cookies } from 'next/headers';
import { EntityType } from '@/types/entityType';
import { api } from './apiClient';

export const removeReactionByEntityId = async (
  entityType: EntityType,
  entityId: string,
) => {
  const cookieHeaders = await cookies();
  const queryParams = new URLSearchParams();
  if (entityType !== undefined && entityId !== undefined) {
    queryParams.append(`${entityType}Id`, entityId);
  }

  const queryString = queryParams.toString();
  const url = `/v1/reactions${queryString ? `?${queryString}` : ''}`;

  const response = await api.delete<void>(url, {
    headers: {
      Cookie: cookieHeaders.toString(),
    },
  });

  return response.data;
};
