import * as React from 'react';
import { Skeleton } from '@/app/components/ui/skeleton';

export function ProfileInfoSkeleton() {
  return (
    <div className="flex">
      {/* Avatar Skeleton */}
      <Skeleton className="h-28 w-28 m-20 rounded-full" />

      {/* Profile Details Skeleton */}
      <div className="flex flex-col gap-4 mt-12">
        {/* Username Skeleton */}
        <Skeleton className="h-8 w-48" />

        {/* Stats Skeleton */}
        <div className="flex gap-5">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-6 w-16" />
        </div>

        {/* Bio Skeleton */}
        <Skeleton className="h-6 w-64" />
      </div>
    </div>
  );
}
