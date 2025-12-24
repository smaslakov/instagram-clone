import * as React from 'react';
import { Camera } from 'lucide-react';

export function PostsTabEmpty() {
  return (
    <div className="flex flex-col m-auto w-full items-center">
      <Camera size={90} className="text-black" />
      <h2 className="font-extrabold text-3xl">Share photos</h2>
      <p className="text-gray-500 mt-3">
        When you share photos, they will appear on your profile.
      </p>
    </div>
  );
}
