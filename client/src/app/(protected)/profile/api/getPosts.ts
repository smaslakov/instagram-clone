'use server';

import { PostProps } from '@/types/postProps';
import { api } from '@/api/apiClient';
import { cookies } from 'next/headers';
import { getCommentNumberByPostId } from '@/api/getCommentNumberByPostId';

export async function getPosts() {
  const cookieHeaders = await cookies();
  const postsResponse = await api.get<PostProps[]>(`/v1/posts/`, {
    headers: {
      Cookie: cookieHeaders.toString(),
    },
  });

  const postsData: PostProps[] = await Promise.all(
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

  return postsData;
}
