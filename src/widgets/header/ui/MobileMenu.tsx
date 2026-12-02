import { useRef } from "react";

import { CustomLink } from "@/components/shared/CustomLink";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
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
        className="[&>button]:top-1 [&>button]:right-1 [&>button]:grid [&>button]:size-11 [&>button]:place-items-center"
        ref={panel => {
          // The generated Sheet supplies its own icon-only close button.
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
        <SheetHeader>
          <SheetTitle>Neon Tattoo</SheetTitle>
          <SheetDescription>
            Профессиональная тату-студия в Кишинёве.
            <span className="text-primary mt-2 block text-sm font-bold">
              Работаем исключительно по предварительной записи
            </span>
          </SheetDescription>
        </SheetHeader>

        <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto overscroll-contain">
          <nav aria-label="Разделы сайта" className="flex flex-col gap-2 px-4">
            {siteSections.map(({ id, text }) => (
              <SheetClose key={id} asChild>
                <a
                  href={`#${id}`}
                  onClick={event => {
                    sectionLink.current = event.currentTarget;
                  }}
                  className="hover:text-primary-hover hover:bg-accent active:bg-secondary inline-flex min-h-11 items-center rounded-lg px-3 transition-colors motion-reduce:transition-none"
                >
                  {text}
                </a>
              </SheetClose>
            ))}
          </nav>

          <div className="flex flex-col gap-2 pl-4">
            <p className="text-sm font-bold uppercase">Связаться с нами</p>
            <p className="text-sm leading-relaxed">
              <SheetClose asChild>
                <CustomLink
                  href={STUDIO_PHONE_HREF}
                  className="bg-secondary inline-flex min-h-11 items-center px-2"
                  text="+373 79 146 506"
                  variant="text"
                />
              </SheetClose>
              <br />
              <span className="text-xs">(Telegram / WhatsApp / Viber)</span>
            </p>
          </div>

          <div className="px-4">
            <p className="text-sm font-bold uppercase">Социальные сети</p>
            <p className="mt-2 text-sm">
              Instagram:{" "}
              <SheetClose asChild>
                <CustomLink
                  href={STUDIO_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-secondary inline-flex min-h-11 items-center px-2"
                  text="@TrinkoTattoo"
                  variant="text"
                />
              </SheetClose>
            </p>
          </div>
        </div>

        <SheetFooter>
          <div>
            <p className="text-sm font-bold uppercase">Часы работы</p>
            <p className="text-primary mt-2 block text-sm font-bold">
              Работаем исключительно по предварительной записи
            </p>
            <ul className="mt-2 space-y-1 text-sm">
              <li className="flex flex-wrap items-center gap-2">
                <p>Понедельник – Пятница:</p>
                <div>
                  <time>10:00</time> – <time>20:00</time>
                </div>
              </li>
              <li className="flex flex-wrap items-center gap-2">
                <p>Суббота – Воскресенье:</p>
                <div>
                  <time>10:00</time> – <time>18:00</time>
                </div>
              </li>
            </ul>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
