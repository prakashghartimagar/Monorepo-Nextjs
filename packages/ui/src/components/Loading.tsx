import React from 'react';
import { cn } from '../utils/cn';

export interface LoadingProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'spinner' | 'dots' | 'pulse';
  className?: string;
}

export const Loading: React.FC<LoadingProps> = ({ 
  size = 'md', 
  variant = 'spinner',
  className 
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  };

  const Spinner = () => (
    <div className={cn(
      'animate-spin rounded-full border-2 border-gray-300 border-t-blue-600',
      sizeClasses[size],
      className
    )} />
  );

  const Dots = () => (
    <div className={cn('flex space-x-1', className)}>
      <div className={cn('bg-gray-400 rounded-full animate-bounce', sizeClasses[size])} />
      <div className={cn('bg-gray-400 rounded-full animate-bounce', sizeClasses[size])} style={{ animationDelay: '0.1s' }} />
      <div className={cn('bg-gray-400 rounded-full animate-bounce', sizeClasses[size])} style={{ animationDelay: '0.2s' }} />
    </div>
  );

  const Pulse = () => (
    <div className={cn(
      'bg-gray-400 rounded-full animate-pulse',
      sizeClasses[size],
      className
    )} />
  );

  switch (variant) {
    case 'dots':
      return <Dots />;
    case 'pulse':
      return <Pulse />;
    default:
      return <Spinner />;
  }
}; 