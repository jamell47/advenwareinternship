import { SVGImage } from 'expo-image';
import { View, StyleSheet } from 'react-native';

export function Welcome2Illustration() {
  return (
    <View style={styles.wrapper}>
      <SVGImage
        source={svgString}
        contentFit="contain"
        style={styles.svg}
        transition={300}
      />
    </View>
  );
}

const svgString = `
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="420"
  height="420"
  viewBox="0 0 420 420"
>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#F6F9FC"/>
      <stop offset="1" stop-color="#FFFFFF"/>
    </linearGradient>
    <linearGradient id="panelGrad" x1="0" y1="0" x2="0" y2="1">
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
  </defs>

  <rect width="420" height="420" rx="48" fill="url(#bg)"/>

  <!-- decorative shapes -->
  <circle cx="70" cy="80" r="34" fill="#E4EBFF" opacity="0.7"/>
  <circle cx="360" cy="350" r="42" fill="#EAF0FE" opacity="0.8"/>
  <rect x="280" y="50" width="90" height="10" rx="5" fill="#C7D6FF" opacity="0.7"/>
  <rect x="300" y="72" width="68" height="8" rx="4" fill="#E4EBFF" opacity="0.65"/>

  <!-- student figure -->
  <g transform="translate(130,128)">
    <path
      d="M0 78 C0 78 44 78 50 46 L57 10 L-57 10 L-50 46 C-44 78 0 78 0 78 Z"
      fill="#1E4FD8"
    />
    <circle cx="0" cy="-4" r="27" fill="#F6D5B8"/>
    <path
      d="M-27 -8 C-27 -32 27 -32 27 -8 C27 2 18 8 0 8 C-18 8 -27 2 -27 -8 Z"
      fill="#2A2A38"
    />
    <circle cx="-9" cy="-2" r="2.2" fill="#1A1A26"/>
    <circle cx="9" cy="-2" r="2.2" fill="#1A1A26"/>
    <path d="M-9 8 Q0 14 9 8" stroke="#1A1A26" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  </g>

  <!-- application panel -->
  <g transform="translate(210,220)">
    <rect x="-110" y="-78" width="220" height="156" rx="22" fill="url(#panelGrad)" stroke="#E4EBFF" stroke-width="2"/>
    <rect x="-100" y="-68" width="200" height="10" rx="5" fill="#1E4FD8"/>
    <rect x="-100" y="-52" width="140" height="8" rx="4" fill="#B7C6FF"/>
    <rect x="-100" y="-38" width="170" height="8" rx="4" fill="#E4EBFF"/>
    <rect x="-100" y="-22" width="120" height="8" rx="4" fill="#E4EBFF"/>
    <rect x="-100" y="-6" width="180" height="8" rx="4" fill="#E4EBFF"/>
    <rect x="-100" y="10" width="150" height="8" rx="4" fill="#E4EBFF"/>
    <rect x="-100" y="26" width="190" height="34" rx="10" fill="url(#accentGrad)"/>
    <rect x="-84" y="34" width="168" height="6" rx="3" fill="#FFFFFF" opacity="0.9"/>
    <rect x="-84" y="46" width="110" height="6" rx="3" fill="#FFFFFF" opacity="0.8"/>
  </g>

  <!-- document stack -->
  <g transform="translate(86,250)">
    <rect x="0" y="0" width="78" height="100" rx="12" fill="#FFFFFF" stroke="#E4EBFF" stroke-width="1.5"/>
    <rect x="12" y="14" width="54" height="6" rx="3" fill="#B7C6FF"/>
    <rect x="12" y="26" width="40" height="5" rx="2.5" fill="#E4EBFF"/>
    <rect x="12" y="36" width="50" height="5" rx="2.5" fill="#E4EBFF"/>
    <rect x="12" y="46" width="44" height="5" rx="2.5" fill="#E4EBFF"/>
    <path d="M58 14 L66 22 L70 14" stroke="#1E4FD8" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="translate(6,-10)">
      <rect x="0" y="0" width="78" height="100" rx="12" fill="#F5F8FF" stroke="#E4EBFF" stroke-width="1.5" opacity="0.9"/>
      <rect x="12" y="14" width="54" height="6" rx="3" fill="#1E4FD8"/>
      <rect x="12" y="26" width="40" height="5" rx="2.5" fill="#C7D6FF"/>
      <rect x="12" y="36" width="50" height="5" rx="2.5" fill="#E4EBFF"/>
    </g>
  </g>

  <!-- upload icon -->
  <g transform="translate(304,212)">
    <circle cx="0" cy="0" r="34" fill="url(#okGrad)"/>
    <path d="M-11 4 L0 -8 L11 4" stroke="#FFFFFF" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="-10" y="6" width="20" height="4" rx="2" fill="#FFFFFF"/>
  </g>

  <!-- checkmarks -->
  <g transform="translate(330,318)">
    <circle cx="0" cy="0" r="22" fill="url(#okGrad)"/>
    <path d="M-8 0 L-2 7 L9 -6" stroke="#FFFFFF" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <g transform="translate(120,350)">
    <circle cx="0" cy="0" r="16" fill="url(#okGrad)"/>
    <path d="M-6 0 L-1 5 L6 -4" stroke="#FFFFFF" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>

  <!-- arrow flow -->
  <path d="M176 332 C196 332 216 332 236 332" stroke="#C7D6FF" stroke-width="2.4" fill="none" stroke-dasharray="6 6" stroke-linecap="round"/>
  <path d="M236 332 L226 326 M236 332 L246 326" stroke="#1E4FD8" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  svg: {
    width: '100%',
    height: '100%',
  },
});
