import type { ComponentProps } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const buttonStyles = {
  menu: "border-input bg-(--glass-surface) text-foreground ease-control flex h-11.5 border px-5.5 py-0 transition-[background-color,border-color] duration-180 lg:hidden [&:hover]:bg-surface-raised [&:hover]:text-primary-hover",
  retry:
    "hover:bg-primary-hover active:bg-primary-active h-11 w-full px-5 transition-[color,background-color,border-color,opacity,translate] duration-200",
};

type CustomButtonProps = ComponentProps<"button"> & {
  variant: keyof typeof buttonStyles;
};

export function CustomButton({ variant, type = "button", className, ...props }: CustomButtonProps) {
  return (
    <Button
      {...props}
      type={type}
      className={cn(
        "rounded-full font-bold focus-visible:ring-0 motion-safe:active:translate-y-px motion-reduce:transition-none",
        buttonStyles[variant],
        className
      )}
    />
  );
}
