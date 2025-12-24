'use server';

import { jwtDecode } from 'jwt-decode';
import { cookies } from 'next/headers';

export async function getUserIdFromAccessToken() {
  try {
    const cookieHeaders = await cookies();
    const accessToken = cookieHeaders.get('accessToken')?.value || '';
    const decodedToken: { userId: string } = jwtDecode(accessToken);

    if (!decodedToken || !decodedToken.userId) {
      throw new Error('Invalid token: userId not found');
    }

    return decodedToken.userId;
  } catch (error) {
    console.error('Error decoding access token:', error);
    throw new Error('Failed to decode access token');
  }
}
