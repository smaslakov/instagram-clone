'use server';

import { cookies } from 'next/headers';
import { api } from '@/api/apiClient';
import { CommentProps } from '@/types/commentProps';
import { getLikesOnCommentNumber } from '@/api/getLikesOnCommentsNumber';

export const getCommentsForPost = async (
  postId: string,
): Promise<CommentProps[]> => {
  try {
    const cookieHeaders = await cookies();
    const queryParams = new URLSearchParams();
    if (postId !== undefined) queryParams.append('postId', postId.toString());

    const queryString = queryParams.toString();
    const url = `/v1/comments/${queryString ? `?${queryString}` : ''}`;

    const response = await api.get<CommentProps[]>(url, {
      headers: {
        Cookie: cookieHeaders.toString(),
      },
    });
    const comments = response.data;

    return await Promise.all(
      comments.map(async (comment) => {
        const initialLikes = await getLikesOnCommentNumber(comment.id);

        return {
          profilePictureUrl: comment.profilePictureUrl,
          username: comment.username,
          commentText: comment.commentText,
          createdAt: comment.createdAt,
          id: comment.id,
          initialLikes,
          userId: comment.userId,
        };
      }),
    );
  } catch (error) {
    console.error('Error fetching comments:', error);
    throw new Error('Failed to fetch comments');
  }
};
