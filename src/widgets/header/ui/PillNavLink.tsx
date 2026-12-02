import { usePillNavAnimation } from "../model/usePillNavAnimation";

type Props = {
  to: string;
  text: string;
  isActive: boolean;
};

export const PillNavLink = ({ to, text, isActive }: Props) => {
  const linkRef = usePillNavAnimation(isActive);

  return (
    <a
      ref={linkRef}
      href={`#${to}`}
      className="text-foreground relative isolate inline-flex h-11 items-center justify-center overflow-hidden rounded-full px-3.25 font-medium xl:px-4"
      aria-current={isActive ? "location" : undefined}
    >
      <span
        className="site-header-pill-fill bg-primary pointer-events-none absolute bottom-0 left-1/2 -z-1 aspect-square rounded-full"
        aria-hidden="true"
      />
      <span className="site-header-pill-label inline-block">{text}</span>
      <span
        className="site-header-pill-alternate text-primary-foreground pointer-events-none absolute"
        aria-hidden="true"
      >
        {text}
      </span>
    </a>
  );
};
