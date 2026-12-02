import { FadeContent, ScrollFloat } from "@/components/shared/TypographyMotion";
import {
  STUDIO_INSTAGRAM_URL,
  STUDIO_MAP_URL,
  STUDIO_PHONE_HREF,
  STUDIO_STREET,
} from "@/lib/config";

import { ContactLink } from "./ui/ContactLink";
import { ContactsScene } from "./ui/ContactsScene";
import { InkSignature } from "./ui/InkSignature";
import { StudioMap } from "./ui/StudioMap";

export const Contacts = () => (
  <section
    id="contacts"
    tabIndex={-1}
    aria-labelledby="contacts-title"
    className="border-border scroll-mt-24 border-t"
  >
    <ContactsScene>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <ScrollFloat>
          <h2
            id="contacts-title"
            className="text-foreground font-headline text-display-compact leading-display-compact tracking-display text-shadow-display lg:text-display lg:leading-display wide-low:text-display-low wide-short:text-display-short wide-short:leading-display-short m-0 font-bold text-balance"
          >
            Как нас найти
          </h2>
        </ScrollFloat>
        <FadeContent>
          <p className="text-text-secondary text-base/relaxed lg:mb-2 lg:w-1/3 lg:text-lg/relaxed">
            Напишите нам, чтобы обсудить эскиз или выбрать время для визита. Отвечаем ежедневно.
          </p>
        </FadeContent>
      </div>

      <div className="mt-8 flex flex-col gap-8 sm:mt-10 md:flex-row md:items-start lg:mt-12 lg:gap-12">
        <StudioMap />
        <div className="flex flex-col gap-6 md:w-2/5 md:shrink-0 lg:w-1/3">
          <div className="border-primary-strong/65 border-t pt-4">
            <ScrollFloat>
              <h3 className="text-text-secondary text-sm font-medium">Студия в Кишинёве</h3>
            </ScrollFloat>
            <address className="not-italic">
              <ContactLink
                href={STUDIO_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                text={STUDIO_STREET}
                className="mt-1 inline-flex min-h-11 w-fit items-center text-3xl/normal font-medium tracking-tight sm:text-4xl/normal"
              />
            </address>
            <FadeContent>
              <p className="text-muted-foreground mt-1 text-sm/relaxed">
                Ниже Центрального автовокзала
              </p>
            </FadeContent>
          </div>

          <div className="border-border border-t pt-4">
            <ScrollFloat>
              <h3 className="text-text-secondary text-sm font-medium">Связаться со студией</h3>
            </ScrollFloat>
            <ContactLink
              href={STUDIO_PHONE_HREF}
              text="+373 79 146 506"
              className="inline-flex min-h-11 w-fit items-center text-2xl font-medium tracking-tight tabular-nums"
            />
            <FadeContent>
              <p className="text-muted-foreground text-sm/relaxed">Telegram / WhatsApp / Viber</p>
            </FadeContent>
            <p className="mt-2 flex flex-wrap items-baseline gap-x-3 text-sm">
              <FadeContent>
                <span className="text-muted-foreground">Instagram</span>
              </FadeContent>
              <ContactLink
                href={STUDIO_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                text="@TrinkoTattoo"
                className="inline-flex min-h-11 items-center"
              />
            </p>
          </div>

          <div className="border-border border-t pt-4">
            <ScrollFloat>
              <h3 className="text-foreground text-lg font-medium">Часы работы</h3>
            </ScrollFloat>
            <ul className="mt-3 space-y-1.5 text-sm sm:text-base">
              <FadeContent>
                <li className="flex flex-wrap justify-between gap-x-4">
                  <span>Понедельник – пятница</span>
                  <span className="whitespace-nowrap tabular-nums">
                    <time>10:00</time> – <time>20:00</time>
                  </span>
                </li>
              </FadeContent>
              <FadeContent>
                <li className="flex flex-wrap justify-between gap-x-4">
                  <span>Суббота – воскресенье</span>
                  <span className="whitespace-nowrap tabular-nums">
                    <time>10:00</time> – <time>18:00</time>
                  </span>
                </li>
              </FadeContent>
            </ul>
            <FadeContent>
              <p className="text-muted-foreground mt-3 text-sm/relaxed">
                Только по предварительной записи.
              </p>
            </FadeContent>
          </div>
        </div>
      </div>

      <InkSignature />
    </ContactsScene>
  </section>
);
