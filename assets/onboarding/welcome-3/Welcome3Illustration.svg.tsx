const svgString = `
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="420"
  height="420"
  viewBox="0 0 420 420"
>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#EAF0FE"/>
      <stop offset="1" stop-color="#FFFFFF"/>
    </linearGradient>
    <linearGradient id="cardGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFFFF"/>
      <stop offset="1" stop-color="#F5F8FF"/>
    </linearGradient>
    <linearGradient id="accentGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1E4FD8"/>
      <stop offset="1" stop-color="#3B72F5"/>
    </linearGradient>
    <linearGradient id="okGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#16A34A"/>
      <stop offset="1" stop-color="#2DA85A"/>
    </linearGradient>
    <linearGradient id="timelineGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1E4FD8"/>
      <stop offset="1" stop-color="#6E96F5"/>
    </linearGradient>
  </defs>

  <rect width="420" height="420" rx="48" fill="url(#bg)"/>

  <circle cx="70" cy="70" r="38" fill="#DCE6FF" opacity="0.7"/>
  <circle cx="360" cy="360" r="46" fill="#EAF0FE" opacity="0.8"/>
  <rect x="280" y="50" width="92" height="10" rx="5" fill="#C7D6FF" opacity="0.7"/>
  <rect x="300" y="72" width="70" height="8" rx="4" fill="#E4EBFF" opacity="0.65"/>

  <g transform="translate(140,108)">
    <path
      d="M0 84 C0 84 46 84 52 50 L58 12 L-58 12 L-52 50 C-46 84 0 84 0 84 Z"
      fill="#1E4FD8"
    />
    <circle cx="0" cy="-2" r="28" fill="#F6D5B8"/>
    <path
      d="M-28 -8 C-28 -34 28 -34 28 -8 C28 4 18 10 0 10 C-18 10 -28 4 -28 -8 Z"
      fill="#2A2A38"
    />
    <circle cx="-9" cy="0" r="2.2" fill="#1A1A26"/>
    <circle cx="9" cy="0" r="2.2" fill="#1A1A26"/>
    <path d="M-9 10 Q0 16 9 10" stroke="#1A1A26" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  </g>

  <g transform="translate(210,70)">
    <line x1="-150" y1="90" x2="150" y2="90" stroke="#D8E1F5" stroke-width="4" stroke-linecap="round"/>
    <line x1="-150" y1="90" x2="150" y2="90" stroke="url(#timelineGrad)" stroke-width="4" stroke-linecap="round" stroke-dasharray="0 1800"/>

    <g transform="translate(-150,90)">
      <circle cx="0" cy="0" r="20" fill="url(#accentGrad)"/>
      <circle cx="0" cy="0" r="13" fill="#FFFFFF"/>
      <path d="M-6 0 L-1 5 L6 -5" stroke="#1E4FD8" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="0" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="#0B1F3A" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif">Applied</text>
    </g>

    <g transform="translate(-50,90)">
      <circle cx="0" cy="0" r="20" fill="url(#accentGrad)"/>
      <circle cx="0" cy="0" r="13" fill="#FFFFFF"/>
      <path d="M-6 0 L-1 5 L6 -5" stroke="#1E4FD8" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="0" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="#0B1F3A" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif">Approved</text>
    </g>

    <g transform="translate(50,90)">
      <circle cx="0" cy="0" r="20" fill="url(#accentGrad)"/>
      <circle cx="0" cy="0" r="13" fill="#FFFFFF"/>
      <path d="M-6 0 L-1 5 L6 -5" stroke="#1E4FD8" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="0" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="#0B1F3A" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif">Placed</text>
    </g>

    <g transform="translate(150,90)">
      <circle cx="0" cy="0" r="20" fill="url(#accentGrad)"/>
      <circle cx="0" cy="0" r="13" fill="#FFFFFF"/>
      <path d="M-6 0 L-1 5 L6 -5" stroke="#1E4FD8" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="0" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="#0B1F3A" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif">Attachment</text>
    </g>

    <g transform="translate(230,90)">
      <circle cx="0" cy="0" r="22" fill="url(#okGrad)"/>
      <circle cx="0" cy="0" r="14" fill="#FFFFFF"/>
      <path d="M-7 0 L-2 6 L8 -6" stroke="#16A34A" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="0" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#0B1F3A" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif">Completed</text>
    </g>
  </g>

  <g transform="translate(76,270)">
    <rect x="0" y="0" width="86" height="92" rx="16" fill="url(#cardGrad)" stroke="#E4EBFF" stroke-width="1.5"/>
    <path d="M24 22 C24 22 20 36 20 42 C20 46 23 48 27 48 L53 48 C57 48 60 46 60 42 C60 36 56 22 56 22 C56 22 52 18 48 18 L36 18 C32 18 28 20 24 22 Z" fill="url(#accentGrad)"/>
    <circle cx="40" cy="42" r="3" fill="#FFFFFF"/>
    <rect x="18" y="60" width="44" height="8" rx="4" fill="#E4EBFF"/>
    <rect x="22" y="74" width="36" height="6" rx="3" fill="#E4EBFF"/>
  </g>

  <g transform="translate(272,286)">
    <rect x="0" y="0" width="80" height="84" rx="16" fill="url(#cardGrad)" stroke="#E4EBFF" stroke-width="1.5"/>
    <rect x="12" y="14" width="56" height="8" rx="4" fill="#1E4FD8"/>
    <rect x="12" y="30" width="34" height="5" rx="2.5" fill="#B7C6FF"/>
    <rect x="12" y="42" width="48" height="5" rx="2.5" fill="#E4EBFF"/>
    <rect x="12" y="54" width="40" height="5" rx="2.5" fill="#E4EBFF"/>
    <rect x="12" y="66" width="56" height="12" rx="6" fill="url(#okGrad)"/>
    <path d="M26 72 L32 78 L46 66" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>

  <g transform="translate(312,132)">
    <circle cx="0" cy="0" r="22" fill="url(#okGrad)"/>
    <path d="M-7 0 L-2 6 L8 -6" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>
`;
`;
