interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}

export function Toggle({ checked, onChange, label }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-dark focus-visible:ring-offset-2 ${
        checked ? 'bg-dili-yellow' : 'bg-[#E3E5EA]'
      }`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-[22px] w-[22px] rounded-full transition-all duration-200 ${
          checked
            ? 'translate-x-[23px] bg-dili-dark'
            : 'translate-x-[3px] bg-white shadow-[0_2px_6px_rgba(17,17,17,0.18)]'
        }`}
      />
    </button>
  );
}
