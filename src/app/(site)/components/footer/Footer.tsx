export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary border-border border-t px-4 py-10">
      <p className="text-muted-foreground text-center text-sm">
        &copy; {currentYear} Neon Tattoo. All rights reserved.
      </p>
    </footer>
  );
};
