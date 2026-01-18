import { HTMLAttributes } from 'react';

interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl';
  color?: 'default' | 'muted' | 'light' | 'primary';
  align?: 'left' | 'center' | 'right';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
}

export const Text = ({ 
  size = 'base', 
  color = 'default', 
  align = 'left',
  weight = 'normal',
  className = '', 
  children, 
  ...props 
}: TextProps) => {
  const sizes = {
    xs: 'text-xs',
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
  };
  
  const colors = {
    default: 'text-text',
    muted: 'text-text-muted',
    light: 'text-text-light',
    primary: 'text-primary',
  };
  
  const aligns = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };
  
  const weights = {
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
  };
  
  return (
    <p className={`${sizes[size]} ${colors[color]} ${aligns[align]} ${weights[weight]} ${className}`} {...props}>
      {children}
    </p>
  );
};
