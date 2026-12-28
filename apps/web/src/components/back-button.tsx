import { LuChevronLeft } from 'react-icons/lu';
import { Link } from 'react-router';

interface BackButtonProps {
  to: string;
  label?: string;
  tone?: 'white' | 'surface';
  className?: string;
}

export function BackButton({
  to,
  label = 'Volver',
  tone = 'white',
  className = '',
}: BackButtonProps) {
  return (
    <Link
      to={to}
      aria-label={label}
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-yellow focus-visible:ring-offset-2 ${
        tone === 'white'
          ? 'bg-white text-dili-dark shadow-card hover:bg-dili-surface'
          : 'bg-dili-surface text-dili-dark hover:bg-[#ECECEF]'
      } ${className}`}
    >
      <LuChevronLeft className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
    </Link>
  );
}
