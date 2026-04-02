import { cn } from "@/lib/cn";

type ChipProps = {
  children: React.ReactNode;
  className?: string;
};

export function Chip({ children, className }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-accentSoft",
        className
      )}
    >
      {children}
    </span>
  );
}
