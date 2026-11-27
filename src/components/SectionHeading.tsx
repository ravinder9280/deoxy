'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import FadeIn from './FadeIn';

interface SectionHeadingProps {
  title?: string;
  description?: string;
  badge?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  description,
  badge,
  align = 'left',
  className,
}) => {
  return (
    <FadeIn direction="up">
      <div
        className={cn(
          'flex flex-col gap-3 w-full',
          align === 'center' && 'items-center text-center',
          align === 'right' && 'items-end text-right',
          align === 'left' && 'items-start text-left',
          className,
        )}
      >
        {badge && (
          <span
            className={cn(
              'inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase border',
              'bg-muted text-foreground border-border shadow-xs select-none',
            )}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary"></span>
            </span>
            {badge}
          </span>
        )}

        {title && (
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
            {title}
          </h2>
        )}

        {description && (
          <p
            className={cn(
              'text-sm font-medium leading-relaxed text-muted-foreground md:text-lg',
              align === 'center' ? 'max-w-2xl' : 'max-w-xl',
            )}
          >
            {description}
          </p>
        )}
      </div>
    </FadeIn>
  );
};

export default SectionHeading;

