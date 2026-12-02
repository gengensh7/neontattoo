"use client";

import { CustomButton } from "@/components/shared/CustomButton";
import { CustomLink } from "@/components/shared/CustomLink";
import { STUDIO_TELEGRAM_URL } from "@/lib/config";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="container flex min-h-svh flex-col items-start justify-center py-12">
      <h1 className="font-headline text-display-compact leading-display-compact tracking-display text-destructive lg:text-display lg:leading-display font-bold text-balance">
        Не удалось загрузить страницу
      </h1>
      <p role="alert" className="text-text-secondary mt-5 text-base/relaxed sm:text-lg/relaxed">
        Попробуйте открыть страницу ещё раз или свяжитесь со студией.
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <CustomButton variant="retry" className="w-auto" onClick={reset}>
          Попробовать ещё раз
        </CustomButton>
        <CustomLink href="/" text="На главную" variant="secondary" reloadDocument />
      </div>
      <CustomLink
        href={STUDIO_TELEGRAM_URL}
        text="Написать в Telegram"
        variant="text"
        className="mt-3 inline-flex min-h-11 items-center text-sm"
      />
    </main>
  );
}
