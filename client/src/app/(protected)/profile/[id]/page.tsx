'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getPosts } from '@/app/(protected)/profile/api/getPosts';
import { getUserInfo } from '@/app/(protected)/profile/api/getUserInfo';
import { PostProps } from '@/types/postProps';
import { getFollowers } from '@/app/(protected)/profile/api/getFollowers';
import { getFollowing } from '@/app/(protected)/profile/api/getFollowing';
import { ProfileTab } from '../enums/profileTab';
import ProfileContent from '../components/profile/profileContent';
import ProfileLoading from '../components/profile/profileSkeleton';

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<ProfileTab>(
    ProfileTab.Publications,
  );
  const [userPosts, setUserPosts] = useState<PostProps[]>([]);
  const [postsCount, setPostsCount] = useState<number>(0);
  const [followersCount, setFollowersCount] = useState<number>(0);
  const [followingCount, setFollowingCount] = useState<number>(0);
  const [profilePictureUrl, setProfilePictureUrl] = useState<string>('');
  const [bio, setBio] = useState<string>('');
  const [username, setUsername] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [errorInPostFetching, setErrorInPostFetching] = useState<string | null>(
    null,
  );

  const { id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [posts, userInfo, followers, followings] = await Promise.all([
          getPosts(),
          getUserInfo(id as string),
          getFollowers(),
          getFollowing(),
        ]);

        setUserPosts(posts);
        setPostsCount(posts.length);
        setBio(userInfo.bio);
        setUsername(userInfo.username);
        setProfilePictureUrl(userInfo.profilePictureUrl);
        setFollowersCount(followers.length);
        setFollowingCount(followings.length);
      } catch (err) {
        console.error('Error fetching data:', err);
        setErrorInPostFetching('Failed to load profile data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return <ProfileLoading />;
  }

  if (errorInPostFetching) {
    return <p className="text-red-500 text-center">{errorInPostFetching}</p>;
  }

  return (
    <ProfileContent
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      userPosts={userPosts}
      postsCount={postsCount}
      followersCount={followersCount}
      followingCount={followingCount}
      profilePictureUrl={profilePictureUrl}
      bio={bio}
      username={username}
    />
  );
}
