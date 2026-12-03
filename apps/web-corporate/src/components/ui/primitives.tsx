import type { ReactNode } from 'react';

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  dark?: boolean;
}

export function SectionHeading({ eyebrow, title, description, dark = false }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl space-y-3">
      {eyebrow ? <p className={`text-label-sm font-semibold uppercase tracking-wide ${dark ? 'text-emerald' : 'text-emerald-text'}`}>{eyebrow}</p> : null}
      <h2 className={`text-headline-lg-mobile md:text-headline-lg font-headline text-balance ${dark ? 'text-white' : 'text-on-surface'}`}>{title}</h2>
      {description ? <p className={`text-body-lg ${dark ? 'text-on-navy-muted' : 'text-on-surface-muted'}`}>{description}</p> : null}
    </div>
  );
}

export interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return <article className={`rounded-lg border border-outline bg-surface p-gutter-lg ${className}`}>{children}</article>;
}

export interface BadgeProps {
  children: ReactNode;
  tone?: 'blue' | 'green' | 'navy' | 'crimson';
  className?: string;
}

const badgeTones: Record<NonNullable<BadgeProps['tone']>, string> = {
  blue: 'bg-primary-soft text-on-primary-soft',
  green: 'bg-emerald-soft text-on-emerald-soft',
  navy: 'bg-surface-navy text-white',
  crimson: 'bg-safety-crimson text-on-safety-crimson',
};

export function Badge({ children, tone = 'blue', className = '' }: BadgeProps) {
  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-label-sm font-semibold ${badgeTones[tone]} ${className}`}>{children}</span>;
}