export function InkSignature() {
  return (
    <div className="border-border mt-10 border-t pt-6 sm:mt-14 sm:pt-8 lg:mt-16">
      <svg
        viewBox="0 0 1000 200"
        role="img"
        aria-label="NeonTattoo"
        className="contacts-signature block h-auto w-full"
      >
        <defs>
          <text
            id="contacts-lettering"
            x="10"
            y="153"
            fontSize="164"
            textLength="974"
            lengthAdjust="spacingAndGlyphs"
            className="[font-family:var(--font-sedwick)]"
          >
            NeonTattoo
          </text>
          <clipPath id="contacts-ink-mask">
            <use href="#contacts-lettering" />
          </clipPath>
          <radialGradient
            id="contacts-gold"
            gradientUnits="userSpaceOnUse"
            cx="0"
            cy="0"
            r="212"
            gradientTransform="translate(470 47) rotate(-14) scale(1.7 .55)"
            spreadMethod="reflect"
          >
            <stop stopColor="var(--primary-strong)" />
            <stop offset=".19" stopColor="var(--primary)" />
            <stop offset=".31" stopColor="var(--primary-hover)" />
            <stop offset=".345" stopColor="var(--foreground)" />
            <stop offset=".365" stopColor="var(--primary-strong)" />
            <stop offset=".43" stopColor="var(--surface-raised)" />
            <stop offset=".59" stopColor="var(--primary-strong)" />
            <stop offset=".78" stopColor="var(--primary-hover)" />
            <stop offset=".85" stopColor="var(--primary)" />
            <stop offset="1" stopColor="var(--primary-strong)" />
          </radialGradient>
          <radialGradient
            id="contacts-gold-bevel"
            href="#contacts-gold"
            gradientTransform="translate(494 36) rotate(-9) scale(1.7 .55)"
          />
          <linearGradient id="contacts-gold-edge" x2="0" y2="1">
            <stop stopColor="var(--primary-hover)" />
            <stop offset=".5" stopColor="var(--primary-strong)" />
            <stop offset="1" stopColor="var(--primary)" />
          </linearGradient>
        </defs>
        <use href="#contacts-lettering" fill="var(--primary)" />
        <g clipPath="url(#contacts-ink-mask)">
          <g className="contacts-metal-flow">
            <rect x="-240" y="-160" width="1480" height="520" fill="url(#contacts-gold)" />
          </g>
          <use
            href="#contacts-lettering"
            fill="none"
            stroke="url(#contacts-gold-bevel)"
            strokeWidth="4"
            opacity=".7"
          />
        </g>
        <use
          href="#contacts-lettering"
          fill="none"
          stroke="url(#contacts-gold-edge)"
          strokeWidth=".8"
        />
      </svg>
    </div>
  );
}
