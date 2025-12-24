import clsx from 'clsx';
import React from 'react';
import Link from 'next/link';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/app/components/ui/avatar';
import { SuggestionProps } from '@/types/suggestionProps';

export function Suggestion({
  id,
  profilePictureUrl,
  username,
  bio,
  variant,
}: SuggestionProps) {
  return (
    <div className="flex items-center gap-4 w-full">
      <Link href={`profile/${id}`}>
        <Avatar
          className={clsx({
            'h-10 w-10': variant === 'normal',
            'h-7 w-7': variant !== 'normal',
          })}
        >
          <AvatarImage src={profilePictureUrl} />
          <AvatarFallback>User profile picture</AvatarFallback>
        </Avatar>
      </Link>
      {/* User Info */}
      <div className="flex flex-col justify-center items-start overflow-hidden">
        <p className="text-sm font-segoe">{username}</p>
        <p className="font-segoe text-gray-400 text-xs overflow-hidden text-ellipsis whitespace-nowrap">
          {bio}
        </p>
      </div>
    </div>
  );
}
