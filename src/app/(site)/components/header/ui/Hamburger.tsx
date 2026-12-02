"use client";

import { useState } from "react";

import { CustomButton } from "@/components/shared/CustomButton";
import { CustomLink } from "@/components/shared/CustomLink";

type MenuComponent = typeof import("./MobileMenu").default;

export function Hamburger() {
  const [Menu, setMenu] = useState<MenuComponent>();
  const [loading, setLoading] = useState(false);

  async function loadMenu() {
    if (loading) return;
    setLoading(true);
    try {
      const { default: MobileMenu } = await import("./MobileMenu");
      setMenu(() => MobileMenu);
    } catch {
      window.location.hash = "footer-navigation";
      document.getElementById("footer-navigation")?.focus({ preventScroll: true });
    } finally {
      setLoading(false);
    }
  }

  const trigger = (
    <CustomButton
      variant="menu"
      aria-haspopup="dialog"
      aria-busy={loading || undefined}
      onClick={Menu ? undefined : loadMenu}
      className="aria-busy:cursor-progress [@media(scripting:none)]:hidden"
    >
      Меню
    </CustomButton>
  );

  if (Menu) return <Menu>{trigger}</Menu>;
  return (
    <>
      {trigger}
      <noscript>
        <CustomLink
          href="#footer-navigation"
          text="Меню"
          variant="secondary"
          className="lg:hidden"
        />
      </noscript>
    </>
  );
}
