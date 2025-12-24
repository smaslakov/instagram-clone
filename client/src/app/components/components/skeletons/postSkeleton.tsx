import { Skeleton } from '@/app/components/ui/skeleton';

export function PostSkeleton() {
  return (
    <div className="w-[450px] max-w-xl bg-white rounded-lg p-4 space-y-4">
      <div className="flex items-center space-x-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-24" />
        </div>
      </div>
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-[600px] w-full rounded-lg" />
      <div className="flex justify-between items-center">
        <div className="flex space-x-4">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-6 w-16" />
        </div>
        <Skeleton className="h-6 w-16" />
      </div>
    </div>
  );
}
