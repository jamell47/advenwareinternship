import { SVGImage } from 'expo-image';
import { View, StyleSheet } from 'react-native';

export function Welcome1Illustration() {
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
  </defs>

  <rect width="420" height="420" rx="48" fill="url(#bg)"/>

  <!-- soft shape accents -->
  <circle cx="60" cy="70" r="36" fill="#DCE6FF" opacity="0.7"/>
  <circle cx="370" cy="360" r="46" fill="#EAF0FE" opacity="0.8"/>
  <rect x="320" y="60" width="60" height="14" rx="7" fill="#C7D6FF" opacity="0.7"/>
  <rect x="280" y="85" width="90" height="10" rx="5" fill="#E4EBFF" opacity="0.7"/>
  <rect x="300" y="105" width="70" height="8" rx="4" fill="#E4EBFF" opacity="0.6"/>

  <!-- student figure -->
  <g transform="translate(150,170)">
    <!-- body -->
    <path
      d="M0 70 C0 70 40 70 46 40 L52 12 L-52 12 L-46 40 C-40 70 0 70 0 70 Z"
      fill="#1E4FD8"
    />
    <!-- head -->
    <circle cx="0" cy="-4" r="26" fill="#F6D5B8"/>
    <!-- hair -->
    <path
      d="M-26 -8 C-26 -30 26 -30 26 -8 C26 2 18 8 0 8 C-18 8 -26 2 -26 -8 Z"
      fill="#2A2A38"
    />
    <!-- face -->
    <circle cx="-9" cy="-2" r="2.2" fill="#1A1A26"/>
    <circle cx="9" cy="-2" r="2.2" fill="#1A1A26"/>
    <path d="M-9 8 Q0 14 9 8" stroke="#1A1A26" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  </g>

  <!-- laptop -->
  <g transform="translate(210,232)">
    <rect x="-58" y="-14" width="116" height="76" rx="10" fill="url(#cardGrad)" stroke="#D8E1F5" stroke-width="2"/>
    <rect x="-50" y="-8" width="100" height="62" rx="6" fill="#FBFCFE"/>
    <rect x="-46" y="34" width="92" height="6" rx="3" fill="#D8E1F5"/>
    <!-- screen mock -->
    <rect x="-42" y="-2" width="84" height="28" rx="5" fill="url(#accentGrad)"/>
    <rect x="-34" y="8" width="68" height="6" rx="3" fill="#FFFFFF" opacity="0.9"/>
    <rect x="-34" y="18" width="46" height="4" rx="2" fill="#FFFFFF" opacity="0.7"/>
    <!-- opportunity cards on screen -->
    <g transform="translate(0,-18)">
      <rect x="-34" y="30" width="30" height="16" rx="4" fill="#FFFFFF"/>
      <rect x="-30" y="34" width="22" height="4" rx="2" fill="#1E4FD8"/>
      <rect x="-34" y="50" width="30" height="16" rx="4" fill="#FFFFFF"/>
      <rect x="-30" y="54" width="22" height="4" rx="2" fill="#3B72F5"/>
    </g>
  </g>

  <!-- opportunity cards floating -->
  <g transform="translate(80,248)">
    <rect x="0" y="0" width="84" height="104" rx="14" fill="url(#cardGrad)" stroke="#E4EBFF" stroke-width="1.5"/>
    <rect x="12" y="14" width="60" height="8" rx="4" fill="#1E4FD8"/>
    <rect x="12" y="30" width="36" height="6" rx="3" fill="#B7C6FF"/>
    <rect x="12" y="42" width="52" height="6" rx="3" fill="#E4EBFF"/>
    <rect x="12" y="54" width="48" height="6" rx="3" fill="#E4EBFF"/>
    <rect x="12" y="70" width="60" height="22" rx="8" fill="url(#accentGrad)"/>
    <rect x="20" y="76" width="44" height="4" rx="2" fill="#FFFFFF" opacity="0.9"/>
    <circle cx="42" cy="92" r="5" fill="#FFFFFF"/>
  </g>

  <g transform="translate(270,250)">
    <rect x="0" y="0" width="74" height="90" rx="14" fill="url(#cardGrad)" stroke="#E4EBFF" stroke-width="1.5"/>
    <rect x="12" y="14" width="50" height="8" rx="4" fill="#3B72F5"/>
    <rect x="12" y="30" width="34" height="6" rx="3" fill="#B7C6FF"/>
    <rect x="12" y="42" width="48" height="6" rx="3" fill="#E4EBFF"/>
    <rect x="12" y="54" width="38" height="6" rx="3" fill="#E4EBFF"/>
    <rect x="12" y="68" width="50" height="16" rx="6" fill="#FFFFFF"/>
    <rect x="20" y="72" width="34" height="4" rx="2" fill="#1E4FD8"/>
  </g>

  <!-- briefcase career icon -->
  <g transform="translate(332,120)">
    <rect x="0" y="14" width="52" height="36" rx="8" fill="url(#accentGrad)"/>
    <rect x="10" y="4" width="32" height="14" rx="4" fill="url(#accentGrad)"/>
    <rect x="6" y="18" width="8" height="28" rx="2" fill="#FFFFFF" opacity="0.85"/>
    <rect x="38" y="18" width="8" height="28" rx="2" fill="#FFFFFF" opacity="0.85"/>
    <rect x="14" y="22" width="24" height="4" rx="2" fill="#FFFFFF" opacity="0.9"/>
  </g>

  <!-- subtle stamps -->
  <g transform="translate(64,300)" opacity="0.7">
    <rect x="0" y="0" width="12" height="12" rx="3" fill="#16A34A"/>
    <path d="M3 3 L9 9 M9 3 L3 9" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>
  </g>
  <g transform="translate(200,330)" opacity="0.7">
    <rect x="0" y="0" width="12" height="12" rx="3" fill="#16A34A"/>
    <path d="M3 3 L9 9 M9 3 L3 9" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>
  </g>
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
