import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'whatsapp';
  children: ReactNode;
}

const BASE =
  'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-center font-display text-lg font-semibold leading-tight transition-colors';

const VARIANTS = {
  primary: 'bg-accent text-night hover:bg-[#ffb45f]',
  whatsapp: 'bg-whatsapp text-white hover:bg-whatsapp-dark',
};

export function ButtonLink({ variant = 'primary', className, children, ...props }: ButtonLinkProps) {
  return (
    <a className={twMerge(clsx(BASE, VARIANTS[variant], className))} {...props}>
      {children}
    </a>
  );
}
