'use server';

import { PostProps } from '@/types/postProps';
import { api } from '@/api/apiClient';
import { cookies } from 'next/headers';
import { getCommentNumberByPostId } from './getCommentNumberByPostId';

export const getPostsSuggestionsData = async (
  page?: number,
  limit?: number,
) => {
  const cookieHeaders = await cookies();

  const queryParams = new URLSearchParams();
  if (page !== undefined) queryParams.append('page', page.toString());
  if (limit !== undefined) queryParams.append('limit', limit.toString());

  const queryString = queryParams.toString();
  const url = `/v1/suggestions/posts${queryString ? `?${queryString}` : ''}`;

  const postsResponse = await api.get<PostProps[]>(url, {
    headers: {
      Cookie: cookieHeaders.toString(),
    },
  });

  const suggestionsData: PostProps[] = await Promise.all(
    postsResponse.data.map(async (post) => {
      const commentsCount = await getCommentNumberByPostId(
        post.postId.toString(),
      );

      return {
        ...post,
        commentsNumber: commentsCount.count,
      };
    }),
  );

  return suggestionsData;
};
