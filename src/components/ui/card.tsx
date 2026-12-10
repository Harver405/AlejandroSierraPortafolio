import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

interface CardProps extends ComponentProps<"div"> {
  /** Añade realce al pasar el cursor (para tarjetas enlazadas). */
  interactive?: boolean;
}

export function Card({ interactive, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card border border-line bg-surface p-6 shadow-card",
        interactive &&
          "transition-[border-color,background-color,transform] duration-300 ease-out-soft " +
            "hover:-translate-y-0.5 hover:border-line-strong hover:bg-surface-raised",
        className,
      )}
      {...props}
    />
  );
}
