import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/app/components/ui/avatar';
import Link from 'next/link';
import { LikeButton } from '@/app/components/ui/like';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchIsLiked,
  LikeState,
  toggleLike,
} from '@/app/(protected)/store/slices/likesSlice';
import { getTimeAgo } from '@/utils/getTimeAgo';
import { formatNumbers } from '@/utils/formatNumber';
import { useEffect } from 'react';
import { addLikeByEntityId } from '@/api/addLikeByEntityId';
import { removeReactionByEntityId } from '@/api/removeLikeByEntityId';
import { CommentProps } from '@/types/commentProps';
import { AppDispatch } from '@/app/(protected)/store/store';

export function Comment({
  profilePictureUrl,
  username,
  commentText,
  createdAt,
  id,
  initialLikes,
  userId,
}: CommentProps) {
  const formattedTimeAgo = createdAt
    ? getTimeAgo(new Date(createdAt), 'short')
    : 'Just now';
  const dispatch = useDispatch<AppDispatch>();

  const { likes, isLiked } = useSelector(
    (state: { likes: LikeState }) =>
      state.likes[id] || {
        likes: initialLikes,
        isLiked: false,
      },
  );

  useEffect(() => {
    dispatch(
      fetchIsLiked({
        entityType: 'comment',
        entityId: id,
        initialLikes,
      }),
    );
  }, [dispatch, id, initialLikes]);

  const handleLike = async () => {
    try {
      dispatch(toggleLike({ itemId: id, initialLikes }));

      if (!isLiked) {
        await addLikeByEntityId('comment', id);
      } else {
        await removeReactionByEntityId('comment', id);
      }
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  return (
    <div className="flex justify-between max-w-sm">
      <div className="flex gap-2">
        {/* User Avatar */}
        <Link href={`/profile/${userId}`}>
          <Avatar className="h-8 w-8">
            <AvatarImage src={profilePictureUrl} />
            <AvatarFallback>User profile picture</AvatarFallback>
          </Avatar>
        </Link>

        {/* Username and Comment */}
        <div className="flex flex-col">
          <div className="flex gap-1 items-center">
            {/* Username */}
            <Link
              href={`/profile/${username}`}
              className="font-semibold text-black text-xs whitespace-nowrap"
            >
              {username}
            </Link>

            {/* Time Ago */}
            <span className="text-sm text-gray-500">{formattedTimeAgo}</span>
          </div>

          {/* Comment Text */}
          <span
            className="text-sm text-black font-normal"
            style={{ wordBreak: 'break-word', whiteSpace: 'normal' }}
          >
            {commentText}
          </span>

          <span className="text-xs text-gray-500">
            {formatNumbers(likes)} likes
          </span>
        </div>
        {/* Like Button */}
        <div className="pt-2">
          <LikeButton isLiked={isLiked} onLike={handleLike} variant="comment" />
        </div>
      </div>
    </div>
  );
}
