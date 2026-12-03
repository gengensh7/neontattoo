import { FragmentFocus } from "@/components/shared/FragmentFocus";
import { Footer } from "@/widgets/footer";
import { Header } from "@/widgets/header";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <FragmentFocus />
      <a
        href="#top"
        className="focus-visible:bg-secondary focus-visible:text-primary sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-60 focus-visible:rounded-full focus-visible:px-5 focus-visible:py-3"
      >
        Перейти к содержанию
      </a>
      <Header />
      <main id="top" tabIndex={-1} className="min-h-screen">
        {children}
      </main>
      <Footer />
    </>
  );
}
