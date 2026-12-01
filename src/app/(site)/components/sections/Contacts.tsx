import { CustomLink } from "@/components/shared/CustomLink";
import { FadeContent, ScrollFloat } from "@/components/shared/TypographyMotion";
import { STUDIO_MAP_URL } from "@/lib/config";

import Map from "../ui/Map";

export const Contacts = () => {
  return (
    <section
      id="contacts"
      className="flex min-h-[calc(100dvh-80px)] scroll-mt-24 flex-col gap-10 pb-16 sm:gap-15 sm:pb-24"
    >
      <div className="border-border border-t pt-16 md:pt-24">
        <div className="container flex flex-col items-center justify-center gap-6 text-center">
          <ScrollFloat>
            <h2 className="text-foreground font-headline text-display-compact leading-display-compact tracking-display text-shadow-display lg:text-display lg:leading-display wide-low:text-display-low wide-short:text-display-short wide-short:leading-display-short m-0 max-w-full font-bold text-balance">
              Как нас найти
            </h2>
          </ScrollFloat>
          <FadeContent>
            <p className="text-muted-foreground">Индивидуальные тату только у нас</p>
          </FadeContent>
        </div>
      </div>

      <div className="container grid grid-cols-1 items-center gap-10 md:grid-cols-2">
        <div className="flex max-w-xl flex-col gap-4">
          <div className="flex flex-col gap-2">
            <FadeContent>
              <p>Индивидуальные тату только у нас </p>
            </FadeContent>
            <FadeContent>
              <p className="text-sm font-bold uppercase">Как нас найти</p>
            </FadeContent>
          </div>
          <FadeContent>
            <p>
              Если у вас есть идея или вы хотите обсудить будущую работу напишите нам. Мы на связи и
              отвечаем на сообщения ежедневно.
            </p>
          </FadeContent>

          <address className="flex flex-col gap-2 not-italic">
            <ScrollFloat>
              <h3 className="text-sm font-bold uppercase">Наша студия</h3>
            </ScrollFloat>
            <CustomLink
              href={STUDIO_MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-fit items-center"
              text="ул. Тигина 65 , Кишинёв (ниже Центрального автовокзала)"
              variant="text"
            />
          </address>

          <div className="flex flex-col gap-2">
            <ScrollFloat>
              <h3 className="text-sm font-bold uppercase">Социальные сети</h3>
            </ScrollFloat>
            <p>
              <FadeContent>
                <span>Instagram:</span>
              </FadeContent>{" "}
              <CustomLink
                href="https://instagram.com/trinko_tattoo"
                target="_blank"
                rel="noreferrer noopener"
                className="bg-secondary inline-flex min-h-11 items-center px-2"
                text="@TrinkoTattoo"
                variant="text"
              />
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <ScrollFloat>
              <h3 className="text-sm font-bold uppercase">Связаться с нами</h3>
            </ScrollFloat>
            <p>
              <CustomLink
                href="tel:+37379146506"
                className="bg-secondary inline-flex min-h-11 items-center px-2"
                text="+373 79 146 506"
                variant="text"
              />
              <br />
              <FadeContent>
                <span className="text-muted-foreground">(Telegram / WhatsApp / Viber)</span>
              </FadeContent>
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <ScrollFloat>
              <h3 className="text-sm font-bold uppercase">Часы работы</h3>
            </ScrollFloat>
            <FadeContent>
              <p className="text-primary font-bold">
                Работаем исключительно по предварительной записи
              </p>
            </FadeContent>
            <ul className="list-none space-y-1 pl-0">
              <FadeContent>
                <li>
                  Понедельник – Пятница: <time>10:00</time> – <time>20:00</time>
                </li>
              </FadeContent>
              <FadeContent>
                <li>
                  Суббота – Воскресенье: <time>10:00</time> – <time>18:00</time>
                </li>
              </FadeContent>
            </ul>
          </div>
        </div>

        <div>
          <Map />
        </div>
      </div>
    </section>
  );
};
