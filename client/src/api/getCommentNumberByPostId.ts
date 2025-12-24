'use server';

import { cookies } from 'next/headers';
import { CommentsNumberProps } from '@/types/commentsNumberProps';
import { api } from './apiClient';

export const getCommentNumberByPostId = async (postId: string) => {
  const cookieHeaders = await cookies();
  const queryParams = new URLSearchParams();
  if (postId !== undefined) queryParams.append('postId', postId.toString());

  const queryString = queryParams.toString();
  const url = `/v1/comments/count/${queryString ? `?${queryString}` : ''}`;

  const response = await api.get<CommentsNumberProps>(url, {
    headers: {
      Cookie: cookieHeaders.toString(),
    },
  });
  return response.data;
};
