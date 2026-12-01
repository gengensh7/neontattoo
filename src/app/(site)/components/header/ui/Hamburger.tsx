"use client";

import { lazy, Suspense, useState } from "react";

import { CustomButton } from "@/components/shared/CustomButton";

const MobileMenu = lazy(() => import("./MobileMenu"));

export function Hamburger() {
  const [requested, setRequested] = useState(false);
  const trigger = (
    <CustomButton variant="menu" aria-haspopup="dialog" onClick={() => setRequested(true)}>
      Меню
    </CustomButton>
  );

  if (!requested) return trigger;
  return (
    <Suspense fallback={trigger}>
      <MobileMenu>{trigger}</MobileMenu>
    </Suspense>
  );
}
