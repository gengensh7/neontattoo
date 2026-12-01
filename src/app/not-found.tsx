import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="mx-auto flex max-w-2xl flex-col gap-10 text-center">
        <span className="text-primary text-4xl font-bold">404</span>

        <h1 className="text-4xl font-bold sm:text-5xl">Страница не найдена</h1>

        <p className="text-text-secondary text-xl">
          К сожалению, страница, которую вы ищете, не существует или была перемещена.
        </p>

        <div className="bg-card border-border flex flex-col gap-4 rounded-xl border p-6">
          <div className="flex items-center justify-center gap-2">
            <span className="font-medium">Что могло случиться?</span>
          </div>
          <ul className="marker:text-primary flex list-disc flex-col gap-2 pl-4 text-left">
            <li>Введен некорректный адрес</li>
            <li>Страница была удалена или перемещена</li>
            <li>Возможна временная недоступность</li>
          </ul>
        </div>

        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link href="/" className="booking-button">
            На главную
          </Link>
        </div>
      </div>
    </div>
  );
}
