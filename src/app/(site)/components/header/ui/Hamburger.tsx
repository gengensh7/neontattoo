"use client";

import { lazy, Suspense, useState } from "react";

import { Button } from "@/components/site-ui/button";

const MobileMenu = lazy(() => import("./MobileMenu"));

export function Hamburger() {
  const [requested, setRequested] = useState(false);
  const trigger = (
    <Button
      type="button"
      variant="outline"
      className="site-header__menu flex h-11.5 px-5.5 py-0 font-bold lg:hidden"
      aria-haspopup="dialog"
      onClick={() => setRequested(true)}
    >
      Меню
    </Button>
  );

  if (!requested) return trigger;
  return (
    <Suspense fallback={trigger}>
      <MobileMenu>{trigger}</MobileMenu>
    </Suspense>
  );
}
