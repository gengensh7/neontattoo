import Image from "next/image";

export const Logo = () => {
  return (
    <a
      className="block w-fit rounded-full"
      href="#top"
      aria-label="Neon Tattoo — в начало страницы"
    >
      <Image
        src="/images/logo.webp"
        width={48}
        height={48}
        className="size-12! grayscale sepia-35"
        alt=""
      />
    </a>
  );
};
