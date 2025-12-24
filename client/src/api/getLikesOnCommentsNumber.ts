'use server';

import { api } from '@/api/apiClient';
import { cookies } from 'next/headers';
import { ReactionProps } from '@/types/reactionProps';

export const getLikesOnCommentNumber = async (commentId: string) => {
  const cookieHeaders = await cookies();
  const queryParams = new URLSearchParams();
  if (commentId !== undefined)
    queryParams.append('commentId', commentId.toString());

  const queryString = queryParams.toString();
  const url = `/v1/reactions/${queryString ? `?${queryString}` : ''}`;

  const response = await api.get<ReactionProps[]>(url, {
    headers: {
      Cookie: cookieHeaders.toString(),
    },
  });

  return response.data.length;
};
