import { ShieldCheck } from 'lucide-react';

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex size-11 items-center justify-center rounded-2xl bg-brand text-on-brand">
        <ShieldCheck size={26} aria-hidden="true" />
      </span>
      <span className="font-display leading-none">
        <span className="block text-2xl font-bold leading-[0.95]">
          <span className="text-brand">Safe</span>
          <span className="text-accent-text">View</span>
        </span>
        <span className="block text-base font-medium leading-none text-ink-soft">Acrylics</span>
      </span>
    </span>
  );
}
