import { About } from "@/widgets/about";
import { Contacts } from "@/widgets/contacts";
import { Courses } from "@/widgets/courses";
import { Gallery } from "@/widgets/gallery";
import { Hero } from "@/widgets/hero";
import { Services } from "@/widgets/services";

import { homePageSeo } from "./seo/home";
import { NeonTattooJsonLd } from "./seo/studioJsonLd";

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
      <Gallery />
      <Services />
      <Courses />
      <Contacts />
    </>
  );
}
