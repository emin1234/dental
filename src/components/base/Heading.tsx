import { ComponentPropsWithoutRef, ElementType } from 'react';

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

interface HeadingProps extends ComponentPropsWithoutRef<'h1'> {
  level?: HeadingLevel;
  color?: 'default' | 'primary' | 'muted';
  align?: 'left' | 'center' | 'right';
}

export const Heading = ({
  level = 2,
  color = 'default',
  align = 'left',
  className = '',
  children,
  ...props
}: HeadingProps) => {
  const Tag = (`h${level}` as unknown) as ElementType;

  const sizes: Record<HeadingLevel, string> = {
    1: 'text-4xl md:text-5xl lg:text-6xl font-bold',
    2: 'text-3xl md:text-4xl lg:text-5xl font-bold',
    3: 'text-2xl md:text-3xl lg:text-4xl font-bold',
    4: 'text-xl md:text-2xl font-semibold',
    5: 'text-lg md:text-xl font-semibold',
    6: 'text-base md:text-lg font-semibold',
  };

  const colors = {
    default: 'text-text',
    primary: 'text-primary',
    muted: 'text-text-muted',
  };

  const aligns = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <Tag
      className={`${sizes[level]} ${colors[color]} ${aligns[align]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
};
