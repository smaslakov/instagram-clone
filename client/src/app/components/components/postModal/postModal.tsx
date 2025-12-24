import * as React from 'react';
import { Dialog, DialogContent, DialogTitle } from '@/app/components/ui/dialog';
import Image from 'next/image';
import { CommentProps } from '@/types/commentProps';
import { useEffect, useState } from 'react';
import { getCommentsForPost } from '@/app/components/components/postModal/api/getCommentsForPost';
import { getTimeAgo } from '@/utils/getTimeAgo';
import { Comment } from '@/app/components/components/comment/comment';
import { ModalProps } from '@/types/modalProps';
import { LikeButton } from '@/app/components/ui/like';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchIsLiked,
  LikeState,
  toggleLike,
} from '@/app/(protected)/store/slices/likesSlice';
import { addLikeByEntityId } from '@/api/addLikeByEntityId';
import { removeReactionByEntityId } from '@/api/removeLikeByEntityId';
import { AppDispatch, RootState } from '@/app/(protected)/store/store';
import { IconButton } from '@/app/components/ui/iconButton';
import { ImageCarousel } from '@/app/components/components/home/posts/imageCarousel';
import { CommentsSkeleton } from '@/app/components/components/skeletons/commentSkeleton';
import { addComment } from '@/api/addComment';
import { UserProps } from '@/types/suggestionUserProps';
import { getUser } from '@/api/getUser';
import { incrementCommentsCount } from '@/app/(protected)/store/slices/commentsSlice';

export function PostModal({ open, post, setOpen }: ModalProps) {
  const [comments, setComments] = useState<CommentProps[]>([]);
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState<boolean>(true);
  const [commentContent, setCommentContent] = useState('');
  const [currentUser, setCurrentUser] = useState<UserProps>();
  const { likes, isLiked } = useSelector(
    (state: { likes: LikeState }) =>
      state.likes[String(post.postId)] || {
        likes: post.likesNumber,
        isLiked: false,
      },
  );

  const commentsCount = useSelector(
    (state: RootState) => state.comments[post.postId] || post.commentsNumber,
  );

  const fetchComments = async () => {
    if (post?.postId) {
      try {
        setLoading(true);
        const response = await getCommentsForPost(post.postId);
        setComments(Array.isArray(response) ? response : [response]);
      } catch (error) {
        console.error('Error fetching comments:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  const fetchCurrentUserData = async () => {
    try {
      const response = await getUser();
      setCurrentUser(response);
    } catch (error) {
      console.error('Error fetching current user data:', error);
    }
  };

  useEffect(() => {
    dispatch(
      fetchIsLiked({
        entityType: 'post',
        entityId: post.postId,
        initialLikes: post.likesNumber,
      }),
    );

    fetchComments();
    fetchCurrentUserData();
  }, [post?.postId, dispatch, post.likesNumber]);

  const handleLike = async () => {
    try {
      dispatch(
        toggleLike({ itemId: post.postId, initialLikes: post.likesNumber }),
      );

      if (!isLiked) {
        await addLikeByEntityId('post', post.postId);
      } else {
        await removeReactionByEntityId('post', post.postId);
      }
    } catch (error) {
      console.error('Error toggling like:', error);
      dispatch(
        toggleLike({ itemId: post.postId, initialLikes: post.likesNumber }),
      );
    }
  };

  const handleAddComment = async () => {
    if (!commentContent.trim() || !currentUser) return;

    try {
      const newComment = await addComment({
        postId: post.postId,
        userId: currentUser.id,
        content: commentContent,
      });

      setComments((prev) => [
        ...prev,
        {
          id: newComment.id,
          userId: currentUser.id,
          username: currentUser.username,
          profilePictureUrl: currentUser.profilePictureUrl,
          commentText: commentContent,
          createdAt: new Date(),
          initialLikes: 0,
        } as CommentProps,
      ]);

      setCommentContent('');

      const { postId } = post;
      dispatch(incrementCommentsCount({ postId }));
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddComment();
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-[1000px] h-[90vh] p-0 bg-white rounded-lg overflow-hidden border-none">
        <DialogTitle className="sr-only">Post by {post.username}</DialogTitle>
        {post && (
          <div className="flex h-full">
            {/* Left side - Post Image */}
            <div className="w-[60%] h-full bg-gray-100 flex items-center justify-center">
              <ImageCarousel fileUrls={post.fileUrls} />
            </div>

            {/* Right side - Post Details and Comments */}
            <div className="w-[40%] h-full flex flex-col border-l border-gray-200">
              {/* Post Header */}
              <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <Image
                    src={post.profilePictureUrl}
                    alt={`${post.username}'s profile`}
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                  <span className="font-semibold">{post.username}</span>
                </div>
              </div>

              {/* Comments Section */}
              <div className="flex-1 overflow-y-auto p-4">
                <div className="mb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Image
                      src={post.profilePictureUrl}
                      alt={`${post.username}'s profile`}
                      width={32}
                      height={32}
                      className="rounded-full"
                    />
                    <div>
                      <span className="font-semibold">{post.username}</span>
                      <p
                        className="text-sm"
                        style={{
                          wordBreak: 'break-word',
                          whiteSpace: 'normal',
                        }}
                      >
                        {post.description}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mb-4">
                    {getTimeAgo(new Date(post.createdAt), 'verbose')}
                  </p>
                </div>

                <div className="space-y-4 overflow-y-auto max-h-[330px]">
                  {loading
                    ? Array(3)
                        .fill(0)
                        .map((_, index) => (
                          // eslint-disable-next-line react/no-array-index-key
                          <div key={`skeleton-${index}`} className="flex gap-2">
                            <CommentsSkeleton />
                          </div>
                        ))
                    : comments.map((comment) => (
                        <Comment
                          key={comment.id}
                          profilePictureUrl={comment.profilePictureUrl}
                          username={comment.username}
                          commentText={comment.commentText}
                          createdAt={comment.createdAt}
                          id={comment.id}
                          initialLikes={comment.initialLikes}
                          userId={comment.userId}
                        />
                      ))}
                </div>
              </div>

              {/* Post Actions and Comment Input */}
              <div className="flex flex-col p-4 border-t border-gray-200">
                <div className="flex gap-2 mb-2">
                  <LikeButton
                    isLiked={isLiked}
                    onLike={handleLike}
                    variant="post"
                  />
                  <IconButton
                    src="/icons/comment.svg"
                    alt="Comment on post"
                    ariaLabel="Comment on post"
                    onClick={() => {
                      document.getElementById('comment-input')?.focus();
                    }}
                  />
                  <IconButton
                    src="/icons/send.svg"
                    alt="Send post"
                    ariaLabel="Send post"
                    width={25}
                    height={25}
                  />
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-sm font-semibold">
                    {likes.toLocaleString()} likes
                  </span>
                  <span className="text-sm text-gray-500">
                    {commentsCount} comments
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    id="comment-input"
                    type="text"
                    placeholder="Add a comment..."
                    className="flex-1 bg-transparent border-none focus:outline-none text-sm"
                    value={commentContent}
                    onChange={(e) => setCommentContent(e.target.value)}
                    onKeyDown={handleKeyDown}
                  />
                  <button
                    type="button"
                    className="text-blue-500 font-semibold text-sm disabled:text-blue-300"
                    onClick={handleAddComment}
                    disabled={!commentContent.trim()}
                  >
                    Post
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
