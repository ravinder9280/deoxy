'use client';

import { cn } from '@/lib/utils';
import Link from 'next/link';

interface BrandButtonProps {
  className?: string;
  label?: string;
  href?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

const BrandButton = ({
  className,
  href,
  label,
  onClick,
  children,
}: BrandButtonProps) => {
  const buttonClasses = cn(
    'text-sm text-background bg-foreground hover:bg-foreground/90 rounded-4xl px-4 py-2.5 font-semibold shadow-sm',
    'ring-1 ring-border hover:ring-ring',
    'transition-colors duration-300 ease-in-out cursor-pointer',
    className,
  );

  if (href) {
    return (
      <Link href={href}>
        <button className={buttonClasses} onClick={onClick}>
          {label}
          {children}
        </button>
      </Link>
    );
  }

  return (
    <button className={buttonClasses} onClick={onClick}>
      {label}
      {children}
    </button>
  );
};

export default BrandButton;

