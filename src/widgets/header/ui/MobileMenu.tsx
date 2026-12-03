import { useRef } from "react";

import { CustomLink } from "@/components/shared/CustomLink";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteSections, STUDIO_INSTAGRAM_URL, STUDIO_PHONE_HREF } from "@/lib/config";

export default function MobileMenu({ children }: { children: React.ReactElement }) {
  const sectionLink = useRef<HTMLAnchorElement | null>(null);

  return (
    <Sheet defaultOpen>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent
        aria-describedby={undefined}
        className="gap-2 [&>button]:top-1 [&>button]:right-1 [&>button]:grid [&>button]:size-11 [&>button]:place-items-center"
        ref={panel => {
          panel?.querySelector(":scope > button")?.setAttribute("aria-label", "Закрыть меню");
        }}
        onCloseAutoFocus={event => {
          if (sectionLink.current) {
            event.preventDefault();
            document
              .getElementById(sectionLink.current.hash.slice(1))
              ?.focus({ preventScroll: true });
            sectionLink.current = null;
          }
        }}
      >
        <SheetHeader className="pt-3 pr-14 pb-0">
          <SheetTitle className="tracking-display text-shadow-display [font-family:var(--font-sedwick)] text-3xl/none font-normal">
            NeonTattoo
          </SheetTitle>
        </SheetHeader>

        <nav
          aria-label="Разделы сайта"
          className="flex min-h-0 flex-1 flex-col justify-center-safe gap-6 overflow-y-auto overscroll-contain px-4 py-1"
        >
          {siteSections.map(({ id, text }) => (
            <SheetClose key={id} asChild>
              <a
                href={`#${id}`}
                onClick={event => {
                  sectionLink.current = event.currentTarget;
                }}
                className="link-hover:text-primary-hover active:text-primary-active inline-flex min-h-11 items-center transition-[color] motion-reduce:transition-none"
              >
                {text}
              </a>
            </SheetClose>
          ))}
        </nav>

        <SheetFooter className="max-h-1/2 shrink-0 gap-4 overflow-y-auto overscroll-contain pt-1">
          <div>
            <p className="text-sm font-bold uppercase">Связаться с нами</p>
            <p className="flex flex-col items-start text-sm leading-relaxed">
              <SheetClose asChild>
                <CustomLink
                  href={STUDIO_PHONE_HREF}
                  className="link-hover:bg-transparent inline-flex min-h-11 items-center transition-[color]"
                  text="+373 79 146 506"
                  variant="text"
                />
              </SheetClose>
              <span className="text-xs">(Telegram / WhatsApp / Viber)</span>
            </p>
          </div>

          <div>
            <p className="text-sm font-bold uppercase">Социальные сети</p>
            <p className="text-sm">
              Instagram:{" "}
              <SheetClose asChild>
                <CustomLink
                  href={STUDIO_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-hover:bg-transparent inline-flex min-h-11 items-center transition-[color]"
                  text="@TrinkoTattoo"
                  variant="text"
                />
              </SheetClose>
            </p>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
