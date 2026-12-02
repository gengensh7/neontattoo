"use client";

import { siteSections } from "@/lib/config";
import { useActiveSection } from "@/lib/useActiveSection";

import { PillNavLink } from "./PillNavLink";

const sectionIds = siteSections.map(link => link.id);

export const Navigation = () => {
  const active = useActiveSection(sectionIds, { headerPx: 96 });

  return (
    <nav
      aria-label="Основная навигация"
      className="hidden items-center gap-0.5 text-sm/normal whitespace-nowrap lg:flex xl:gap-1.5"
    >
      {siteSections.map(({ id, text }) => (
        <PillNavLink key={id} to={id} text={text} isActive={active === id} />
      ))}
    </nav>
  );
};
