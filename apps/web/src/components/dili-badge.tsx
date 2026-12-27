export function DiliBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex h-8 shrink-0 items-center justify-center rounded-full bg-dili-yellow px-3.5 font-display text-[21px] font-extrabold uppercase leading-none tracking-[0.01em] text-dili-dark ${className}`}
    >
      DILI
    </span>
  );
}
