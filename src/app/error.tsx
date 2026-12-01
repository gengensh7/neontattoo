"use client";
import Link from "next/link";

import { Button } from "@/components/site-ui/button";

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
          <Button onClick={reset} className="w-full font-bold">
            Попробовать ещё раз
          </Button>
          <Link href="/" className="booking-button booking-button--secondary w-full">
            На главную
          </Link>
          <div className="border-border border-t pt-6">
            <p className="text-muted-foreground text-sm">
              Проблема остаётся?
              <a
                href="https://t.me/d0nt_sell"
                className="text-link bg-secondary ml-2 inline-flex min-h-11 items-center px-2"
              >
                Напишите нам
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
