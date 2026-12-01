"use client";

import { CustomButton } from "@/components/shared/CustomButton";
import { CustomLink } from "@/components/shared/CustomLink";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="bg-background text-foreground flex min-h-screen items-center justify-center p-8">
      <div className="max-w-md space-y-8 text-center">
        <div>
          <h1 className="text-destructive mb-4 text-5xl font-bold">Ошибка!</h1>
          <p className="text-text-secondary mb-6">Что-то пошло не так во время загрузки страницы</p>
          {error.message && (
            <div className="bg-secondary mb-6 rounded-lg p-4 text-left">
              <p className="text-destructive font-mono text-sm wrap-break-word">{error.message}</p>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-4">
          <CustomButton variant="retry" onClick={reset}>
            Попробовать ещё раз
          </CustomButton>
          <CustomLink href="/" className="w-full" text="На главную" variant="secondary" />
          <div className="border-border border-t pt-6">
            <p className="text-muted-foreground text-sm">
              Проблема остаётся?
              <CustomLink
                href="https://t.me/d0nt_sell"
                className="bg-secondary ml-2 inline-flex min-h-11 items-center px-2"
                text="Напишите нам"
                variant="text"
              />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
