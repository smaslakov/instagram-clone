import { Post } from '@/app/components/components/home/posts/post';
import { FeedProps } from '@/types/feedProps';

export function Feed({ posts }: FeedProps) {
  if (!posts || posts.length === 0) {
    return (
      <section className="flex flex-col items-center gap-6 min-w-md">
        <p className="text-gray-500">No posts available</p>
      </section>
    );
  }
  return (
    <section className="flex flex-col items-center gap-6 min-w-md">
      {posts.map((post) => (
        <Post key={post.postId} {...post} />
      ))}
    </section>
  );
}
