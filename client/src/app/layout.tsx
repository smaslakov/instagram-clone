'use client';

import '@/app/globals.css';
import { PropsWithChildren } from 'react';
import { Provider } from 'react-redux';
import { store } from '@/app/(protected)/store/store';

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <Provider store={store}>{children}</Provider>
      </body>
    </html>
  );
}
