'use client';

import { Heart } from 'lucide-react';
import { LikeProps } from '@/types/likeProps';

export function LikeButton({ isLiked, onLike, variant = 'post' }: LikeProps) {
  const size = variant === 'post' ? '24' : '16';
  const color = variant === 'post' ? 'text-black' : 'text-gray-400';
  return (
    <div className="flex flex-col items-center">
      <button onClick={onLike} type="button" aria-label="Like">
        <Heart
          fill={isLiked ? 'red' : 'none'}
          size={size}
          className={`cursor-pointer transition-colors ${
            isLiked ? 'text-red-500' : color
          }`}
        />
      </button>
    </div>
  );
}
