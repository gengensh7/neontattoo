import type { Metadata } from "next";

const title = "Neon Tattoo — тату-студия в Кишинёве";
const description =
  "Татуировки по индивидуальным эскизам, пирсинг, перманентный макияж и курсы тату в Кишинёве. Посмотрите работы и цены. Запись по телефону +373 79 146 506.";
const image = {
  url: "/og_image.png",
  alt: "Neon Tattoo — логотип и телефон тату-студии в Кишинёве",
  width: 1200,
  height: 630,
  type: "image/png",
};

export const homePageSeo: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "Neon Tattoo",
    locale: "ru_MD",
    url: "/",
    title,
    description,
    images: [image],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};
