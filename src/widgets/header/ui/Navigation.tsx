import { siteSections } from "@/lib/config";

import { useActiveSection } from "../model/useActiveSection";
import { PillNavLink } from "./PillNavLink";

export const Navigation = () => {
  const active = useActiveSection();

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
