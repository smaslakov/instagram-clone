import { ProfileInfoSkeleton } from '@/app/(protected)/profile/components/profileInfo/profileInfoSkeleton';
import { PostsTabSkeleton } from '@/app/(protected)/profile/components/postsTab/postsTabSkeleton';
import { Divider } from '@/app/(protected)/profile/ui/divider';
import { TAB_CONFIGURATIONS } from '@/app/(protected)/profile/constants';
import { TabBtn } from '@/app/(protected)/profile/ui/tabBtn';

export default function ProfileSkeleton() {
  return (
    <div className="flex flex-col max-w-3xl m-auto">
      {/* User Info Skeleton */}
      <ProfileInfoSkeleton />

      <Divider />

      {/* Tab Buttons */}
      <div className="flex gap-10 justify-center">
        {TAB_CONFIGURATIONS.map((tab) => (
          <TabBtn
            key={tab.value}
            isActive={false}
            label={tab.label}
            icon={tab.icon}
          />
        ))}
      </div>

      {/* Publications Tab Content Skeleton */}
      <PostsTabSkeleton />
    </div>
  );
}
