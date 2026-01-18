import { HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'bordered' | 'elevated';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
}

export const Card = ({ 
  variant = 'default', 
  padding = 'md', 
  hover = false,
  className = '', 
  children, 
  ...props 
}: CardProps) => {
  const baseStyles = 'bg-background-surface rounded-lg';
  
  const variants = {
    default: '',
    bordered: 'border border-border',
    elevated: 'shadow-lg',
  };
  
  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };
  
  const hoverStyles = hover ? 'transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer' : '';
  
  return (
    <div 
      className={`${baseStyles} ${variants[variant]} ${paddings[padding]} ${hoverStyles} ${className}`} 
      {...props}
    >
      {children}
    </div>
  );
};
