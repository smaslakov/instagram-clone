import * as React from 'react';
import Image from 'next/image';
import { PostProps } from '@/types/postProps';
import { useState } from 'react';

interface PostsTabProps {
  userPosts: PostProps[];
}
export function PostsTab({ userPosts }: PostsTabProps) {
  const [selectedPost, setSelectedPost] = useState<PostProps | null>(null);
  const [open, setOpen] = useState(false);

  const [PostModalComponent, setPostModalComponent] =
    useState<React.ComponentType<any> | null>(null);

  const openModal = async (post: PostProps) => {
    console.log('Post:', post);
    if (!PostModalComponent) {
      const modalModule = await import(
        '@/app/components/components/postModal/postModal'
      );
      setPostModalComponent(() => modalModule.PostModal);
    }
    setSelectedPost({
      ...post,
    });
    setOpen(true);
  };
  return (
    <div className="grid grid-cols-3 gap-4 mt-8">
      {userPosts.map((post) => (
        <div
          key={post.postId}
          className="relative h-64 overflow-hidden"
          onClick={() => openModal(post)}
        >
          <Image
            src={post.fileUrls[0]}
            alt={`Post ${post.postId}`}
            fill
            className="object-cover w-full h-full"
          />
        </div>
      ))}
      {open && selectedPost && PostModalComponent && (
        <PostModalComponent open={open} setOpen={setOpen} post={selectedPost} />
      )}
    </div>
  );
}
