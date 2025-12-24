export type LikeProps = {
  isLiked: boolean;
  onLike: () => void;
  variant?: 'post' | 'comment';
};
