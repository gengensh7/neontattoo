"use client";

import { useEffect } from "react";

export function FragmentFocus() {
  useEffect(() => {
    const root = document.documentElement;
    const keyboard = () => root.setAttribute("data-keyboard-navigation", "");
    const pointer = () => root.removeAttribute("data-keyboard-navigation");
    document.addEventListener("keydown", keyboard, true);
    document.addEventListener("pointerdown", pointer, true);
    return () => {
      document.removeEventListener("keydown", keyboard, true);
      document.removeEventListener("pointerdown", pointer, true);
      pointer();
    };
  }, []);

  return null;
}
