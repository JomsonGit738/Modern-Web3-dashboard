import { ReactNode } from "react";

import { cn } from "@/lib/utils";

type PageShellProps = {
  children: ReactNode;
  className?: string;
};

export function PageShell({ children, className }: PageShellProps) {
  return (
    <div
      className={cn(
        "relative min-h-screen bg-gradient-to-b from-background via-background to-background",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.12),transparent_40%),radial-gradient(circle_at_20%_20%,_rgba(14,165,233,0.12),transparent_35%)]" />
      <div className="relative">{children}</div>
    </div>
  );
}
