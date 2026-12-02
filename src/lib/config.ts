export const DOMAIN_URL = "https://neontattoo.xyz";
export const STUDIO_STREET = "ул. Тигина, 65";
export const STUDIO_COORDINATES: [number, number] = [47.0200287, 28.8473541];
export const STUDIO_MAP_URL = "https://maps.app.goo.gl/teMuLJCAnjMB1xKWA";
export const STUDIO_PHONE = "+37379146506";
export const STUDIO_PHONE_HREF = `tel:${STUDIO_PHONE}`;
export const STUDIO_INSTAGRAM_URL = "https://instagram.com/trinko_tattoo";
export const STUDIO_TELEGRAM_URL = "https://t.me/Trinkonfox";

export const siteSections = [
  { id: "about", text: "О нас" },
  { id: "services", text: "Галерея" },
  { id: "portfolio", text: "Портфолио" },
  { id: "packages", text: "Услуги и цены" },
  { id: "course", text: "Курсы тату" },
  { id: "contacts", text: "Контакты" },
] as const;
