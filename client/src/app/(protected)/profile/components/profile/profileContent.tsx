import { ProfileInfo } from '@/app/(protected)/profile/components/profileInfo/profileInfo';
import { Divider } from '@/app/(protected)/profile/ui/divider';
import { TAB_CONFIGURATIONS } from '@/app/(protected)/profile/constants';
import { PostsTab } from '@/app/(protected)/profile/components/postsTab/postsTab';
import { PostsTabEmpty } from '@/app/(protected)/profile/components/postsTab/postsTabEmpty';
import { PostProps } from '@/types/postProps';
import { TabBtn } from '../../ui/tabBtn';
import { ProfileTab } from '../../enums/profileTab';

type ProfileContentProps = {
  activeTab: ProfileTab;
  setActiveTab: (tab: ProfileTab) => void;
  userPosts: PostProps[];
  postsCount: number;
  followersCount: number;
  followingCount: number;
  profilePictureUrl: string;
  bio: string;
  username: string;
};

export default function ProfileContent({
  activeTab,
  setActiveTab,
  userPosts,
  postsCount,
  followersCount,
  followingCount,
  profilePictureUrl,
  bio,
  username,
}: ProfileContentProps) {
  return (
    <div className="flex flex-col max-w-3xl m-auto">
      {/* User Info */}
      <ProfileInfo
        username={username}
        bio={bio}
        profilePictureUrl={profilePictureUrl}
        followersCount={followersCount}
        postsCount={postsCount}
        followingCount={followingCount}
      />

      <Divider />

      {/* Tab Buttons */}
      <div className="flex gap-10 justify-center">
        {TAB_CONFIGURATIONS.map((tab) => (
          <TabBtn
            key={tab.value}
            isActive={activeTab === tab.value}
            label={tab.label}
            icon={tab.icon}
            onClick={() => setActiveTab(tab.value)}
          />
        ))}
      </div>

      {/* Publications Tab Content */}
      {activeTab === ProfileTab.Publications && (
        <>
          {/* Empty State */}
          {userPosts.length === 0 && <PostsTabEmpty />}

          {/* Posts Display */}
          {userPosts.length > 0 && <PostsTab userPosts={userPosts} />}
        </>
      )}
    </div>
  );
}
