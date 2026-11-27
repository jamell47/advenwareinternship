/**
 * PLACEHOLDER ASSETS
 *
 * The onboarding screens use hand-built SVG illustrations exported as React
 * components, so these image files are not strictly required for onboarding.
 * They exist here so app.json does not reference missing assets during startup.
 *
 * Replace with real app icon / splash artwork before publishing.
 */
import { Platform } from 'react-native';

const size = 512;

function whiteBackground() {
  return (
    <svg width={size} height={size} xmlns="http://www.w3.org/2000/svg">
      <rect width={size} height={size} fill="#FFFFFF" />
    </svg>
  );
}

const iconSvg = `
<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${size}" height="${size}" rx="96" fill="#1E4FD8"/>
  <path
    d="M${size * 0.28} ${size * 0.36}
       L${size * 0.5} ${size * 0.22}
       L${size * 0.72} ${size * 0.36}
       L${size * 0.62} ${size * 0.36}
       L${size * 0.62} ${size * 0.5}
       L${size * 0.38} ${size * 0.5}
       L${size * 0.38} ${size * 0.36}
       Z"
    fill="#FFFFFF"
  />
  <rect x="${size * 0.34}" y="${size * 0.42}" width="${size * 0.32}" height="${size * 0.30}" rx="${size * 0.06}" fill="#FFFFFF"/>
  <rect x="${size * 0.38}" y="${size * 0.47}" width="${size * 0.24}" height="${size * 0.08}" rx="${size * 0.02}" fill="#1E4FD8"/>
  <rect x="${size * 0.38}" y="${size * 0.57}" width="${size * 0.18}" height="${size * 0.05}" rx="${size * 0.015}" fill="#C7D6FF"/>
  <circle cx="${size * 0.74}" cy="${size * 0.32}" r="${size * 0.07}" fill="#FFFFFF"/>
</svg>
`;

export const icon = Platform.OS === 'web'
  ? iconSvg
  : (typeof document !== 'undefined'
      ? iconSvg
      : iconSvg);

export const splashIcon = iconSvg;
export const adaptiveIcon = iconSvg;
export const favicon = iconSvg;
