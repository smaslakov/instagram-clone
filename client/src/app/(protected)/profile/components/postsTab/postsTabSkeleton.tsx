import * as React from 'react';
import { Skeleton } from '@/app/components/ui/skeleton';

export function PostsTabSkeleton() {
  return (
    <div className="grid grid-cols-3 gap-4 mt-8">
      {[...Array(6)].map((_, index) => (
        // eslint-disable-next-line react/no-array-index-key
        <Skeleton key={index} className="h-64 w-full" />
      ))}
    </div>
  );
}
