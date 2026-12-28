import type { ReactNode } from 'react';

interface BottomSheetProps {
  children: ReactNode;
  className?: string;
  header?: ReactNode;
}

export function BottomSheet({ children, className = '', header }: BottomSheetProps) {
  return (
    <section
      className={`relative z-10 flex flex-col rounded-t-[24px] bg-white shadow-[0_-8px_30px_rgba(17,17,17,0.08)] ${className}`}
    >
      {header ?? (
        <div className="flex justify-center pb-3 pt-3" aria-hidden="true">
          <span className="h-[5px] w-12 rounded-full bg-[#C9CBD1]" />
        </div>
      )}
      {children}
    </section>
  );
}
