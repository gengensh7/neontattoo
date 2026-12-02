import type { ComponentProps } from "react";

import { CustomLink } from "@/components/shared/CustomLink";
import { cn } from "@/lib/utils";

export function ContactLink({
  className,
  ...props
}: Omit<ComponentProps<typeof CustomLink>, "variant">) {
  return (
    <CustomLink
      {...props}
      variant="text"
      className={cn("link-hover:bg-transparent transition-[color]", className)}
    />
  );
}
