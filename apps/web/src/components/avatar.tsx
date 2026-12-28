const tones = [
  'from-[#FFD95A] to-[#F6B800] text-dili-dark',
  'from-[#DDE2E8] to-[#AEB7C2] text-dili-dark',
  'from-[#F1E1CB] to-[#D4B48C] text-dili-dark',
  'from-[#C9D3DC] to-[#8FA0B0] text-dili-dark',
  'from-[#4A4A4A] to-[#1C1C1C] text-white',
  'from-[#FFE9A8] to-[#E8C15C] text-dili-dark',
];

const sizeClasses = {
  xs: 'h-6 w-6 text-[9px]',
  sm: 'h-8 w-8 text-[10px]',
  md: 'h-10 w-10 text-xs',
  lg: 'h-12 w-12 text-sm',
  xl: 'h-[68px] w-[68px] text-[20px]',
} as const;

export type AvatarSize = keyof typeof sizeClasses;

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getTone(name: string): string {
  let hash = 0;
  for (let index = 0; index < name.length; index += 1) {
    hash = (hash * 31 + name.charCodeAt(index)) >>> 0;
  }
  return tones[hash % tones.length];
}

interface AvatarProps {
  name: string;
  size?: AvatarSize;
  ring?: boolean;
  status?: boolean;
  className?: string;
}

export function Avatar({
  name,
  size = 'md',
  ring = false,
  status = false,
  className = '',
}: AvatarProps) {
  return (
    <span className={`relative inline-flex shrink-0 ${className}`}>
      <span
        aria-hidden="true"
        className={`flex items-center justify-center rounded-full bg-gradient-to-br font-semibold uppercase leading-none tracking-[-0.02em] ${sizeClasses[size]} ${getTone(name)} ${
          ring ? 'ring-[2.5px] ring-dili-yellow' : ''
        }`}
      >
        {getInitials(name)}
      </span>
      {status ? (
        <span
          aria-hidden="true"
          className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-dili-yellow"
        />
      ) : null}
    </span>
  );
}
