import type { Metadata } from 'next';
import '@/app/globals.css';
import type { PropsWithChildren } from 'react';

export const metadata: Metadata = {
  title: 'instagram-clone',
  description: 'Social media app',
};

export default function ProtectedLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <main className="container mx-auto">{children}</main>
      </body>
    </html>
  );
}
