import { Skeleton } from '@/app/components/ui/skeleton';

export function CommentsSkeleton() {
  return (
    <div className="flex gap-2 items-start">
      <Skeleton className="h-8 w-8 rounded-full" />
      <div className="flex flex-col gap-2 flex-1">
        <div className="flex gap-1 items-center">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-3 w-12" />
        </div>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-3 w-16" />
      </div>
      <Skeleton className="h-6 w-6 mt-2" />
    </div>
  );
}
