'use client';

import * as React from 'react';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/app/components/ui/avatar';
import { ProfileInfoProps } from '@/app/(protected)/profile/types/profileInfoProps';
import { StatItem } from '@/app/(protected)/profile/ui/statItem';

export function ProfileInfo({
  username,
  bio,
  profilePictureUrl,
  followersCount,
  postsCount,
  followingCount,
}: ProfileInfoProps) {
  const statItems = [
    { label: 'Posts', value: postsCount },
    { label: 'Followers', value: followersCount },
    { label: 'Following', value: followingCount },
  ];
  return (
    <div className="flex">
      {/* Avatar */}
      <Avatar className="flex justify-center items-center h-28 w-28 m-20">
        <AvatarImage src={profilePictureUrl} />
        <AvatarFallback>User profile picture</AvatarFallback>
      </Avatar>

      {/* Profile Details */}
      <div className="flex flex-col gap-4 mt-12">
        {/* Username */}
        <span className="text-3xl font-light">{username}</span>

        {/* Stats */}
        <div className="flex gap-5">
          {statItems.map((stat) => (
            <StatItem key={stat.label} label={stat.label} value={stat.value} />
          ))}
        </div>

        {/* Bio */}
        <span className="text-base font-normal">{bio}</span>
      </div>
    </div>
  );
}
