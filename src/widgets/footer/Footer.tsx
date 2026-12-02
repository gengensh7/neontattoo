import { CustomLink } from "@/components/shared/CustomLink";
import { FadeContent, ScrollFloat } from "@/components/shared/TypographyMotion";
import {
  siteSections,
  STUDIO_INSTAGRAM_URL,
  STUDIO_MAP_URL,
  STUDIO_PHONE_HREF,
  STUDIO_STREET,
} from "@/lib/config";

const contactLinkClass =
  "link-hover:bg-transparent inline-flex min-h-9 items-center transition-colors pointer-coarse:min-h-11";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-border bg-background border-t">
      <div className="container pt-9 pb-4 sm:pt-12">
        <div className="flex flex-wrap gap-y-6 sm:gap-y-8 md:flex-nowrap md:gap-x-8 lg:justify-between">
          <div className="flex w-full flex-wrap items-end justify-between gap-x-3 gap-y-4 md:w-auto md:flex-1 md:flex-col md:items-start md:justify-start lg:flex-none">
            <div>
              <FadeContent>
                <p className="text-foreground font-(family-name:--font-sedwick) text-3xl/none sm:text-5xl/none">
                  Neon Tattoo
                </p>
              </FadeContent>
              <FadeContent>
                <p className="text-muted-foreground mt-2 text-sm/5">Тату-студия в Кишинёве</p>
              </FadeContent>
            </div>
            <CustomLink href={STUDIO_PHONE_HREF} text="Записаться" className="px-4 sm:px-5.5" />
          </div>

          <nav
            id="footer-navigation"
            tabIndex={-1}
            aria-labelledby="footer-nav-title"
            className="w-1/2 min-w-0 scroll-mt-24 pr-3 md:w-auto md:flex-1 md:pt-2 md:pr-0 lg:w-72 lg:flex-none xl:w-80 2xl:w-96"
          >
            <ScrollFloat>
              <h2 id="footer-nav-title" className="text-foreground text-base font-medium">
                Разделы сайта
              </h2>
            </ScrollFloat>
            <ul className="mt-1 flex flex-wrap text-sm">
              {siteSections.map(({ id, text }) => (
                <li key={id} className="w-full sm:w-1/2">
                  <a
                    href={`#${id}`}
                    className="text-text-secondary hover:text-primary-hover active:text-primary-active inline-flex min-h-9 items-center rounded-sm font-medium transition-colors duration-150 motion-reduce:transition-none pointer-coarse:min-h-11"
                  >
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="w-1/2 min-w-0 pl-3 md:w-auto md:flex-1 md:pt-2 md:pl-0 lg:flex-none lg:text-right">
            <ScrollFloat>
              <h2 className="text-foreground text-base font-medium">Контакты</h2>
            </ScrollFloat>
            <address className="mt-1 text-sm not-italic">
              <ul>
                <li>
                  <CustomLink
                    href={STUDIO_PHONE_HREF}
                    text="+373 79 146 506"
                    variant="text"
                    className={contactLinkClass}
                  />
                </li>
                <li>
                  <CustomLink
                    href={STUDIO_MAP_URL}
                    text={STUDIO_STREET}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="text"
                    className={contactLinkClass}
                  />
                </li>
                <li>
                  <CustomLink
                    href={STUDIO_INSTAGRAM_URL}
                    text="Instagram"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="text"
                    className={contactLinkClass}
                  />
                </li>
              </ul>
            </address>
          </div>
        </div>

        <div className="border-border mt-6 flex flex-wrap items-center justify-between gap-x-4 border-t pt-2 sm:mt-8">
          <p className="text-muted-foreground py-2 text-xs/5">
            &copy; {currentYear} Neon Tattoo. <span lang="en">All rights reserved.</span>
          </p>
          <CustomLink
            href="#top"
            text="Вернуться наверх"
            variant="text"
            className={`${contactLinkClass} ml-auto text-sm`}
          />
        </div>
      </div>
    </footer>
  );
};
