import Link from "next/link";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

type CustomLinkProps = Omit<ComponentProps<"a">, "children" | "href"> & {
  href: string;
  text: string;
  reloadDocument?: boolean;
  variant?: "primary" | "secondary" | "text";
};

export function CustomLink({
  href,
  text,
  variant = "primary",
  reloadDocument = false,
  className,
  ...props
}: CustomLinkProps) {
  const Anchor = !reloadDocument && href.startsWith("/") && !href.startsWith("//") ? Link : "a";

  return (
    <Anchor
      {...props}
      href={href}
      className={cn(
        "ease-control duration-180 motion-reduce:transition-none motion-reduce:duration-0",
        variant === "text"
          ? "rounded-link text-primary link-hover:bg-primary/10 link-hover:text-primary-hover active:text-primary-active font-semibold transition-[color,background-color]"
          : "inline-flex min-h-11.5 items-center justify-center gap-3.5 rounded-full border px-5.5 text-sm/normal font-bold whitespace-nowrap transition-[background-color,color,border-color,translate] motion-safe:active:translate-y-px",
        variant === "primary" &&
          "bg-primary text-primary-foreground link-hover:bg-primary-hover active:bg-primary-active border-transparent",
        variant === "secondary" &&
          "border-input text-foreground link-hover:border-primary link-hover:bg-surface-raised link-hover:text-primary-hover link-hover:active:text-primary-hover active:bg-secondary bg-transparent",
        className
      )}
    >
      {text}
    </Anchor>
  );
}
