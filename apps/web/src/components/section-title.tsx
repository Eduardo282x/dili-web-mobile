import type { ReactNode } from 'react';

interface SectionTitleProps {
  children: ReactNode;
  id?: string;
}

export function SectionTitle({ children, id }: SectionTitleProps) {
  return (
    <h2
      id={id}
      className="font-display text-[24px] font-extrabold uppercase leading-none tracking-[-0.02em] text-dili-ink"
    >
      {children}
    </h2>
  );
}
