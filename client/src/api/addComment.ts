'use server';

import { cookies } from 'next/headers';
import { CommentProps } from '@/types/commentProps';
import { api } from './apiClient';

interface AddCommentParams {
  postId: string;
  userId: string;
  content: string;
  mediaType?: string;
  mediaUrl?: string;
}
export const addComment = async ({
  postId,
  userId,
  content,
  mediaType,
  mediaUrl,
}: AddCommentParams): Promise<CommentProps> => {
  const cookieHeaders = await cookies();
  const queryParams = new URLSearchParams();
  queryParams.append('postId', postId);

  const response = await api.post<CommentProps>(
    `/v1/comments?${queryParams.toString()}`,
    {
      userId,
      content,
      ...(mediaType && { mediaType }),
      ...(mediaUrl && { mediaUrl }),
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookieHeaders.toString(),
      },
    },
  );

  return response.data;
};
