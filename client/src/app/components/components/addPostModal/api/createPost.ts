'use server';

import { api } from '@/api/apiClient';
import { cookies } from 'next/headers';
import { PostResponse } from '@/types/postResponseType';

export async function createPost(
  files: File[],
  description: string,
): Promise<PostResponse> {
  const cookieHeaders = await cookies();
  const formData = new FormData();

  files.forEach((file) => formData.append('files', file));
  formData.append('description', description);

  try {
    const response = await api.post<PostResponse>('/v1/posts', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Cookie: cookieHeaders.toString(),
      },
    });

    return response.data;
  } catch (error) {
    console.error('Error creating post:', error);
    throw error;
  }
}
