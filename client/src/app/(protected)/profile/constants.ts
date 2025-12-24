import { Bookmark, Grid3X3, Video } from 'lucide-react';
import { ProfileTab } from '@/app/(protected)/profile/enums/profileTab';
import React from 'react';

export const TAB_CONFIGURATIONS = [
  {
    label: 'PUBLICATIONS',
    icon: React.createElement(Grid3X3, { className: 'mt-4 h-3 w-3' }),
    value: ProfileTab.Publications,
  },
  {
    label: 'REELS',
    icon: React.createElement(Video, { className: 'mt-4 h-3 w-3' }),
    value: ProfileTab.Reels,
  },
  {
    label: 'MARKS',
    icon: React.createElement(Bookmark, { className: 'mt-4 h-3 w-3' }),
    value: ProfileTab.Marks,
  },
];
