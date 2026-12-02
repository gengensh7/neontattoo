import { NeonTattooJsonLd } from "@/lib/seo/jsonld";

import { About } from "./components/sections/About";
import { Contacts } from "./components/sections/Contacts";
import { Course } from "./components/sections/Course";
import { Hero } from "./components/sections/Hero";
import { Packages } from "./components/sections/Packages";
import { Services } from "./components/sections/Services";
import { homePageSeo } from "./seo/home";

export const metadata = homePageSeo;

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(NeonTattooJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero>
        <About />
      </Hero>
      <Services />
      <Packages />
      <Course />
      <Contacts />
    </>
  );
}
