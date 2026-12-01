import { cva } from "class-variance-authority";
import type { ComponentProps } from "react";

import { Button as PrimitiveButton } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const siteButtonVariants = cva(
  "rounded-full transition-[color,background-color,border-color,opacity,transform] duration-200 active:translate-y-px motion-reduce:transform-none motion-reduce:transition-none focus-visible:ring-0 aria-invalid:ring-destructive/40 aria-invalid:ring-2",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 active:bg-destructive/80 dark:bg-destructive",
        outline:
          "border-input bg-secondary text-foreground shadow-none hover:border-primary hover:bg-accent hover:text-primary-hover active:bg-secondary dark:bg-secondary dark:border-input dark:hover:bg-accent",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-surface-raised active:bg-secondary",
        ghost:
          "hover:bg-accent hover:text-accent-foreground active:bg-secondary dark:hover:bg-accent",
        link: "text-primary font-semibold no-underline hover:no-underline hover:bg-primary/10 hover:text-primary-hover active:text-primary-active",
      },
      size: {
        default: "h-11 px-5 py-2 has-[>svg]:px-4",
        sm: "h-9 rounded-full gap-1.5 px-4 has-[>svg]:px-3",
        lg: "h-12 rounded-full px-6 has-[>svg]:px-5",
        icon: "size-11",
        "icon-sm": "size-9",
        "icon-lg": "size-12",
      },
    },
  }
);

export function Button({
  variant = "default",
  size = "default",
  className,
  ...props
}: ComponentProps<typeof PrimitiveButton>) {
  return (
    <PrimitiveButton
      {...props}
      variant={variant}
      size={size}
      className={cn(siteButtonVariants({ variant, size }), className)}
    />
  );
}
