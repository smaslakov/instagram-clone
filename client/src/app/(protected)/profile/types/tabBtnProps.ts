import React from 'react';

export type TabBtnProps = {
  isActive: boolean;
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
};
