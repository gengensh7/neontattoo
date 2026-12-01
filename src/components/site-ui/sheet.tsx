"use client";

import type { ComponentProps } from "react";

import { SheetContent as PrimitiveSheetContent } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export {
  Sheet,
  SheetClose,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function SheetContent({
  className,
  ...props
}: ComponentProps<typeof PrimitiveSheetContent>) {
  return (
    <PrimitiveSheetContent
      {...props}
      className={cn("site-sheet bg-popover text-popover-foreground", className)}
    />
  );
}
