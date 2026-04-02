import { cn } from "@/lib/cn";

type SurfaceCardProps = {
  children: React.ReactNode;
  className?: string;
};

export function SurfaceCard({ children, className }: SurfaceCardProps) {
  return (
    <div
      className={cn(
        "surface-outline rounded-[1.75rem] border border-border bg-surface-soft backdrop-blur-md",
        className
      )}
    >
      {children}
    </div>
  );
}
