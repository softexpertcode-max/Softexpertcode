export function MasteryIllustration({ slug }: { slug: string }) {
  switch (slug) {
    case 'ecommerce':
      return (
        <svg width="190" height="150" viewBox="0 0 220 170" fill="none" aria-hidden="true">
          {/* Backdrop buildings/shapes */}
          <rect x="26" y="42" width="44" height="96" rx="6" fill="#152060" opacity="0.7" />
          <rect x="148" y="34" width="46" height="104" rx="6" fill="#152060" opacity="0.7" />
          <circle cx="52" cy="30" r="8" fill="#4DD9E5" opacity="0.25" />
          <circle cx="176" cy="24" r="6" fill="#FFB347" opacity="0.35" />

          {/* Main phone / storefront */}
          <rect x="66" y="20" width="88" height="126" rx="12" fill="#0d1b3e" stroke="#4DD9E5" strokeWidth="2.5" />
          <rect x="74" y="34" width="72" height="94" rx="6" fill="#152060" />

          {/* Store awning */}
          <path d="M70 34h80l6 14H64l6-14z" fill="#4361EE" />
          <path d="M78 34v14M94 34v14M110 34v14M126 34v14M142 34v14" stroke="#4DD9E5" strokeWidth="2" />

          {/* Product cards inside phone */}
          <rect x="82" y="56" width="26" height="30" rx="4" fill="#4361EE" />
          <rect x="112" y="56" width="26" height="30" rx="4" fill="#4DD9E5" opacity="0.85" />
          <rect x="82" y="92" width="56" height="10" rx="3" fill="#ffffff" opacity="0.85" />
          <rect x="82" y="108" width="38" height="12" rx="6" fill="#FFB347" />

          {/* Floating shopping bag */}
          <rect x="140" y="92" width="40" height="46" rx="6" fill="#4361EE" stroke="#ffffff" strokeWidth="2" />
          <path d="M150 92v-7a10 10 0 0 1 20 0v7" stroke="#FFB347" strokeWidth="2.5" fill="none" />
          <circle cx="160" cy="115" r="7" fill="#4DD9E5" />

          {/* Ground line */}
          <line x1="20" y1="146" x2="200" y2="146" stroke="#4DD9E5" strokeWidth="2" strokeOpacity="0.45" />
        </svg>
      );

    case 'restaurant':
      return (
        <svg width="190" height="150" viewBox="0 0 220 170" fill="none" aria-hidden="true">
          {/* Isometric base */}
          <polygon points="110,148 34,110 110,72 186,110" fill="#152060" stroke="#4DD9E5" strokeWidth="2" />
          <polygon points="110,148 34,110 34,120 110,158" fill="#0d1b3e" />
          <polygon points="110,148 186,110 186,120 110,158" fill="#102050" />

          {/* Back wall / menu board */}
          <polygon points="44,96 110,63 110,24 44,57" fill="#4361EE" opacity="0.9" />
          <polygon points="110,63 176,96 176,57 110,24" fill="#1b2a6b" />
          <rect x="60" y="48" width="34" height="20" rx="3" transform="skewY(-24)" fill="#ffffff" opacity="0.9" />
          <rect x="122" y="18" width="34" height="20" rx="3" transform="skewY(24)" fill="#4DD9E5" opacity="0.9" />

          {/* Service counter */}
          <polygon points="74,108 110,90 146,108 110,126" fill="#4DD9E5" />
          <polygon points="74,108 110,126 110,138 74,120" fill="#2743C7" />
          <polygon points="110,126 146,108 146,120 110,138" fill="#4361EE" />

          {/* Cloche / dish */}
          <path d="M98 106a12 12 0 0 1 24 0H98z" fill="#FFB347" />
          <circle cx="110" cy="93" r="2.5" fill="#ffffff" />

          {/* Floating stars */}
          <circle cx="164" cy="34" r="7" fill="#FFB347" />
          <circle cx="54" cy="36" r="5" fill="#4DD9E5" opacity="0.6" />
        </svg>
      );

    case 'real-estate':
      return (
        <svg width="190" height="150" viewBox="0 0 220 170" fill="none" aria-hidden="true">
          {/* Sky accents */}
          <circle cx="164" cy="34" r="10" fill="#FFB347" opacity="0.85" />
          <circle cx="46" cy="40" r="6" fill="#4DD9E5" opacity="0.35" />

          {/* Left dark building */}
          <rect x="34" y="60" width="42" height="86" rx="4" fill="#152060" stroke="#4DD9E5" strokeWidth="1.8" />
          <rect x="42" y="72" width="10" height="10" rx="1.5" fill="#4DD9E5" />
          <rect x="58" y="72" width="10" height="10" rx="1.5" fill="#ffffff" opacity="0.8" />
          <rect x="42" y="90" width="10" height="10" rx="1.5" fill="#ffffff" opacity="0.8" />
          <rect x="58" y="90" width="10" height="10" rx="1.5" fill="#FFB347" />
          <rect x="42" y="108" width="10" height="10" rx="1.5" fill="#4DD9E5" />
          <rect x="58" y="108" width="10" height="10" rx="1.5" fill="#ffffff" opacity="0.8" />

          {/* Center tall tower */}
          <rect x="82" y="30" width="54" height="116" rx="5" fill="#4361EE" />
          <rect x="92" y="42" width="14" height="12" rx="2" fill="#ffffff" />
          <rect x="112" y="42" width="14" height="12" rx="2" fill="#4DD9E5" />
          <rect x="92" y="62" width="14" height="12" rx="2" fill="#4DD9E5" />
          <rect x="112" y="62" width="14" height="12" rx="2" fill="#ffffff" />
          <rect x="92" y="82" width="14" height="12" rx="2" fill="#FFB347" />
          <rect x="112" y="82" width="14" height="12" rx="2" fill="#ffffff" />

          {/* Front modern house */}
          <path d="M104 108l28-20 28 20v38h-56v-38z" fill="#0d1b3e" stroke="#4DD9E5" strokeWidth="2.2" />
          <rect x="124" y="122" width="16" height="24" rx="2" fill="#FFB347" />
          <rect x="142" y="54" width="38" height="92" rx="4" fill="#1b2a6b" stroke="#4361EE" strokeWidth="1.8" />
          <rect x="150" y="66" width="8" height="8" fill="#4DD9E5" />
          <rect x="162" y="66" width="8" height="8" fill="#ffffff" />
          <rect x="150" y="82" width="8" height="8" fill="#ffffff" />
          <rect x="162" y="82" width="8" height="8" fill="#4DD9E5" />

          {/* Ground */}
          <line x1="20" y1="146" x2="200" y2="146" stroke="#4DD9E5" strokeWidth="2" strokeOpacity="0.5" />
        </svg>
      );

    case 'healthcare':
      return (
        <svg width="190" height="150" viewBox="0 0 220 170" fill="none" aria-hidden="true">
          {/* Tablet frame */}
          <rect x="44" y="26" width="132" height="106" rx="12" fill="#152060" stroke="#4DD9E5" strokeWidth="2.4" />
          <rect x="54" y="38" width="112" height="82" rx="6" fill="#0d1b3e" />

          {/* Pulse wave */}
          <path
            d="M64 82h20l8-20 12 36 10-24 8 8h34"
            stroke="#4DD9E5"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Medical cross badge */}
          <circle cx="164" cy="42" r="20" fill="#4361EE" stroke="#ffffff" strokeWidth="2.5" />
          <rect x="160" y="31" width="8" height="22" rx="2" fill="#ffffff" />
          <rect x="153" y="38" width="22" height="8" rx="2" fill="#ffffff" />

          {/* Bottom floating pill */}
          <rect x="68" y="120" width="84" height="24" rx="12" fill="#FFB347" />
          <circle cx="84" cy="132" r="5" fill="#0d1b3e" />
          <rect x="94" y="129" width="44" height="6" rx="3" fill="#0d1b3e" />
        </svg>
      );

    case 'education':
      return (
        <svg width="190" height="150" viewBox="0 0 220 170" fill="none" aria-hidden="true">
          {/* Dashboard screen */}
          <rect x="42" y="22" width="136" height="86" rx="8" fill="#152060" stroke="#4DD9E5" strokeWidth="2" />
          <rect x="54" y="34" width="54" height="32" rx="4" fill="#4361EE" />
          <path d="M62 58l12-12 10 8 16-14" stroke="#FFB347" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="116" y="34" width="50" height="10" rx="3" fill="#ffffff" opacity="0.85" />
          <rect x="116" y="50" width="38" height="8" rx="3" fill="#4DD9E5" opacity="0.8" />
          <rect x="54" y="76" width="112" height="18" rx="4" fill="#0d1b3e" />

          {/* Desk & learners */}
          <rect x="34" y="120" width="152" height="8" rx="4" fill="#4DD9E5" />
          <circle cx="76" cy="96" r="10" fill="#FFB347" />
          <path d="M60 120c0-9 7-14 16-14s16 5 16 14" fill="#4361EE" />
          <circle cx="144" cy="96" r="10" fill="#ffffff" />
          <path d="M128 120c0-9 7-14 16-14s16 5 16 14" fill="#4DD9E5" />

          {/* Ground */}
          <line x1="24" y1="146" x2="196" y2="146" stroke="#4DD9E5" strokeWidth="2" strokeOpacity="0.45" />
        </svg>
      );

    default:
      return (
        <svg width="190" height="150" viewBox="0 0 220 170" fill="none" aria-hidden="true">
          {/* Layered SaaS screens */}
          <rect x="30" y="42" width="54" height="72" rx="8" fill="#152060" stroke="#4361EE" strokeWidth="2" />
          <rect x="136" y="42" width="54" height="72" rx="8" fill="#152060" stroke="#4361EE" strokeWidth="2" />
          <rect x="76" y="22" width="68" height="108" rx="10" fill="#0d1b3e" stroke="#4DD9E5" strokeWidth="2.5" />

          {/* Screen UI */}
          <rect x="86" y="36" width="48" height="24" rx="4" fill="#4361EE" />
          <rect x="86" y="68" width="48" height="10" rx="3" fill="#ffffff" opacity="0.85" />
          <rect x="86" y="84" width="32" height="10" rx="3" fill="#4DD9E5" />
          <rect x="86" y="102" width="48" height="14" rx="5" fill="#FFB347" />

          {/* Gears & accents */}
          <circle cx="52" cy="28" r="9" fill="#4DD9E5" opacity="0.8" />
          <circle cx="170" cy="28" r="7" fill="#FFB347" />
          <circle cx="152" cy="112" r="16" fill="none" stroke="#4DD9E5" strokeWidth="2.5" />
          <line x1="163" y1="123" x2="176" y2="136" stroke="#4DD9E5" strokeWidth="3" strokeLinecap="round" />

          {/* Ground */}
          <line x1="22" y1="146" x2="198" y2="146" stroke="#4DD9E5" strokeWidth="2" strokeOpacity="0.45" />
        </svg>
      );
  }
}
