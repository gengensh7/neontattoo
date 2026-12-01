import { cn } from "@/lib/utils";

type Props = {
  to: string;
  text: string;
  className?: string;
  isActive?: boolean;
};

export const CustomNavLink = ({ to, text, className, isActive }: Props) => {
  return (
    <a
      href={`#${to}`}
      className={cn(
        "text-link inline-flex min-h-11 items-center",
        isActive && "bg-accent font-semibold",
        className
      )}
      aria-current={isActive ? "location" : undefined}
    >
      {text}
    </a>
  );
};
