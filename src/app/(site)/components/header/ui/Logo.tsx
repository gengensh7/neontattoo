import Image from "next/image";

export const Logo = () => {
  return (
    <a className="block w-fit rounded-full" href="#top">
      <Image
        src="/images/logo.webp"
        width={48}
        height={48}
        className="size-12! grayscale sepia-35"
        alt="Neon Tattoo Logo"
      />
    </a>
  );
};
