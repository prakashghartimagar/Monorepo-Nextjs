import React from 'react';
import { cn } from '../utils/cn';

export interface AlertProps {
  children: React.ReactNode;
  variant?: 'info' | 'success' | 'warning' | 'danger';
  title?: string;
  className?: string;
}

export const Alert: React.FC<AlertProps> = ({ 
  children, 
  variant = 'info',
  title,
  className 
}) => {
  const baseClasses = 'p-4 rounded-lg border';
  
  const variantClasses = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    success: 'bg-green-50 border-green-200 text-green-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    danger: 'bg-red-50 border-red-200 text-red-800'
  };

  return (
    <div className={cn(baseClasses, variantClasses[variant], className)}>
      {title && (
        <h4 className="font-medium mb-2">{title}</h4>
      )}
      <div>{children}</div>
    </div>
  );
}; 