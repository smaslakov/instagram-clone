import React from 'react';
import { TabBtnProps } from '@/app/(protected)/profile/types/tabBtnProps';

export function TabBtn({ isActive, label, icon, onClick }: TabBtnProps) {
  return (
    <button
      type="button"
      className={`flex items-center gap-1 border-t-2 ${
        isActive
          ? 'border-gray-600 text-gray-600'
          : 'border-transparent text-gray-400 hover:text-gray-600'
      }`}
      onClick={onClick}
    >
      <span className="mt-[-17]">{icon}</span>
      <span className="text-xs font-normal my-3.5">{label}</span>
    </button>
  );
}
