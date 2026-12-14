import { cn } from "@/lib/utils";

interface RollTextProps {
  children: string;
  className?: string;
}

/**
 * Texto con giro vertical suave en hover usando únicamente CSS compositor (0 JS).
 */
export function RollText({ children, className }: RollTextProps) {
  return (
    <span className={cn("roll-link", className)}>
      <span className="roll-link-inner">{children}</span>
    </span>
  );
}
