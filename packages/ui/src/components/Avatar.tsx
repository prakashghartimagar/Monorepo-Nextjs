import React from 'react';
import { cn } from '../utils/cn';

export interface AvatarProps {
  src?: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({ 
  src, 
  alt = 'Avatar',
  size = 'md',
  className 
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const baseClasses = 'rounded-full bg-gray-300 flex items-center justify-center text-gray-600 font-medium';

  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={cn(sizeClasses[size], 'rounded-full object-cover', className)}
      />
    );
  }

  return (
    <div className={cn(sizeClasses[size], baseClasses, className)}>
      {alt.charAt(0).toUpperCase()}
    </div>
  );
}; 