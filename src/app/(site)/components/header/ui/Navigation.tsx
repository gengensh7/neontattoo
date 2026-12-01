"use client";

import { useActiveSection } from "@/lib/useActiveSection";

import { PillNavLink } from "./PillNavLink";

const links = [
  { to: "about", text: "О нас" },
  { to: "services", text: "Услуги" },
  { to: "portfolio", text: "Портфолио" },
  { to: "packages", text: "Пакеты" },
  { to: "course", text: "Курсы тату" },
  { to: "contacts", text: "Контакты" },
] as const;

const sectionIds = links.map(link => link.to);

export const Navigation = () => {
  const active = useActiveSection(sectionIds, { headerPx: 96 });

  return (
    <nav
      aria-label="Основная навигация"
      className="hidden items-center gap-0.5 text-sm/normal whitespace-nowrap lg:flex xl:gap-1.5"
    >
      {links.map(l => (
        <PillNavLink key={l.to} to={l.to} text={l.text} isActive={active === l.to} />
      ))}
    </nav>
  );
};
