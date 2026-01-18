import { HTMLAttributes } from 'react';

interface SectionProps extends HTMLAttributes<HTMLElement> {
  background?: 'default' | 'surface' | 'muted';
  spacing?: 'sm' | 'md' | 'lg';
}

export const Section = ({ 
  background = 'default', 
  spacing = 'lg', 
  className = '', 
  children, 
  ...props 
}: SectionProps) => {
  const backgrounds = {
    default: 'bg-background',
    surface: 'bg-background-surface',
    muted: 'bg-background-muted',
  };
  
  const spacings = {
    sm: 'py-section-sm',
    md: 'py-16 md:py-20',
    lg: 'py-section',
  };
  
  return (
    <section className={`${backgrounds[background]} ${spacings[spacing]} ${className}`} {...props}>
      {children}
    </section>
  );
};
