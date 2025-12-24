import { PostProps } from '@/types/postProps';
import { IconButton } from '@/app/components/ui/iconButton';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/app/components/ui/avatar';
import * as React from 'react';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { LikeButton } from '@/app/components/ui/like';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchIsLiked,
  LikeState,
  toggleLike,
} from '@/app/(protected)/store/slices/likesSlice';
import { getTimeAgo } from '@/utils/getTimeAgo';
import { addLikeByEntityId } from '@/api/addLikeByEntityId';
import { removeReactionByEntityId } from '@/api/removeLikeByEntityId';
import { ImageCarousel } from '@/app/components/components/home/posts/imageCarousel';
import { ModalProps } from '@/types/modalProps';
import { addComment } from '@/api/addComment';
import { RootState, AppDispatch } from '@/app/(protected)/store/store';
import {
  incrementCommentsCount,
  setCommentsCount,
} from '@/app/(protected)/store/slices/commentsSlice';

export function Post({
  postId,
  userId,
  description,
  fileUrls,
  createdAt,
  likesNumber,
  username,
  profilePictureUrl,
  commentsNumber,
  updatedAt,
}: PostProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const { likes, isLiked } = useSelector(
    (state: { likes: LikeState }) =>
      state.likes[String(postId)] || { likes: likesNumber, isLiked: false },
  );
  const commentsCount = useSelector(
    (state: RootState) => state.comments[postId] || commentsNumber,
  );

  const [open, setOpen] = useState(false);

  const [commentContent, setCommentContent] = useState('');

  useEffect(() => {
    dispatch(
      fetchIsLiked({
        entityType: 'post',
        entityId: postId,
        initialLikes: likesNumber,
      }),
    );
    dispatch(setCommentsCount({ postId, count: commentsNumber }));
  }, [dispatch, likesNumber, postId]);

  const handleLike = async () => {
    try {
      dispatch(toggleLike({ itemId: postId, initialLikes: likesNumber }));
      if (!isLiked) {
        await addLikeByEntityId('post', postId);
      } else {
        await removeReactionByEntityId('post', postId);
      }
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  const [PostModal, setPostModal] =
    useState<React.ComponentType<ModalProps> | null>(null);

  const openModal = async () => {
    if (!PostModal) {
      const postModalModule = await import(
        '@/app/components/components/postModal/postModal'
      );
      setPostModal(() => postModalModule.PostModal);
    }
    setOpen(true);
  };

  const postImage = fileUrls?.[0] ? (
    <ImageCarousel fileUrls={fileUrls} />
  ) : (
    <div className="w-full h-64 bg-gray-200 flex items-center justify-center">
      <p className="text-gray-500">No image available</p>
    </div>
  );

  const handleAddComment = async () => {
    if (!commentContent.trim()) return;

    try {
      await addComment({
        postId,
        userId,
        content: commentContent,
      });
      dispatch(
        incrementCommentsCount({
          postId,
        }),
      );
      setCommentContent('');
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  return (
    <article className="bg-white border border-gray-300 rounded-md shadow-sm w-full max-w-md">
      {/* Post Header */}
      <header className="flex p-4 justify-between items-center border-b border-gray-300 rounded-md">
        <div className="flex items-center gap-4">
          <Link href={`/profile/${userId}`}>
            <Avatar>
              <AvatarImage
                src={profilePictureUrl}
                alt={`Profile picture of ${username}`}
              />
              <AvatarFallback>User profile picture</AvatarFallback>
            </Avatar>
          </Link>
          <strong className="text-sm">{username}</strong>
        </div>
        <IconButton
          src="/icons/dotBtn.svg"
          alt="Post settings"
          ariaLabel="Post settings"
        />
      </header>

      {/* Post Image */}
      <div className="w-full p-2">{postImage}</div>

      {open && PostModal && (
        <PostModal
          open={open}
          setOpen={setOpen}
          post={{
            updatedAt,
            postId,
            userId,
            description,
            fileUrls,
            createdAt,
            likesNumber,
            username,
            profilePictureUrl,
            commentsNumber,
          }}
        />
      )}

      {/* Post Buttons */}
      <div className="flex justify-between px-5 py-3">
        <div className="flex gap-5">
          {/* Like Button integrated here */}
          <LikeButton isLiked={isLiked} onLike={handleLike} variant="post" />
          <IconButton
            src="/icons/comment.svg"
            alt="Comment on post"
            ariaLabel="Comment on post"
            onClick={openModal}
          />
          <IconButton
            src="/icons/send.svg"
            alt="Send post"
            ariaLabel="Send post"
            width={25}
            height={25}
          />
        </div>
        <IconButton
          src="/icons/bookmark.svg"
          alt="Bookmark post"
          ariaLabel="Bookmark post"
        />
      </div>

      {/* Post Description */}
      <div className="px-5 pb-3">
        <p className="text-sm font-semibold">{likes.toLocaleString()} likes</p>
        <p className="text-sm">
          <span className="font-semibold">{username}</span>{' '}
          {isExpanded ? description : description.slice(0, 100)}
          {description.length > 100 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-blue-500 text-sm ml-2"
              type="button"
              aria-label={isExpanded ? 'Show less' : 'Show more'}
            >
              {isExpanded ? 'less' : 'more'}
            </button>
          )}
        </p>
        <p className="text-xs text-gray-500">
          {getTimeAgo(new Date(createdAt), 'verbose')}
        </p>
        <button
          type="button"
          aria-label="View all comments"
          className="text-sm font-semibold text-gray-400"
          onClick={openModal}
        >
          View all {commentsCount} comments
        </button>
      </div>

      {/* Post Comments Input */}
      <div className="relative p-2 border-t border-gray-300">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={commentContent}
            onChange={(e) => setCommentContent(e.target.value)}
            placeholder="Add a comment..."
            className="bg-white text-gray-600 px-4 py-1 pl-7 w-full focus:outline-none"
          />
          <button
            type="button"
            className="text-blue-500 font-semibold text-sm"
            onClick={handleAddComment}
          >
            Post
          </button>
        </div>
        <div className="absolute left-3 top-3">
          <IconButton
            src="/icons/smile.svg"
            alt="Insert emoji"
            ariaLabel="Insert emoji"
          />
        </div>
      </div>
    </article>
  );
}
