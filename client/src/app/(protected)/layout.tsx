'use client';

import '@/app/globals.css';
import { PropsWithChildren, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/app/(protected)/store/store';
import { getUserIdFromAccessToken } from '@/utils/getUserId';
import {
  clearUserId,
  setUserId,
} from '@/app/(protected)/store/slices/userSlice';
import { useRouter } from 'next/navigation';
import { Header } from '@/app/components/components/header/header';

export default function ProtectedLayout({ children }: PropsWithChildren) {
  const dispatch = useDispatch();
  const router = useRouter();
  const userId = useSelector((state: RootState) => state.user.userId);

  useEffect(() => {
    if (userId) return;

    const initializeUserId = async () => {
      try {
        const id = await getUserIdFromAccessToken();
        if (!id) throw new Error('Invalid or missing access token');
        dispatch(setUserId(id));
      } catch (error) {
        dispatch(clearUserId());
        router.push('/sign-in');
      }
    };

    initializeUserId();
  }, [dispatch, userId, router]);

  return (
    <div className="bg-gray-100">
      <Header />
      <main className="container mx-auto">{children}</main>
    </div>
  );
}
