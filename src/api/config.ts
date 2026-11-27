import { StyleSheet, Text, View, TouchableOpacity, ImageSource } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Dimensions, Image } from "react-native";

const colors = {
  background: "#F4F7FB",
  surface: "#FFFFFF",
  primary: "#1E4FD8",
  primaryDark: "#1439A6",
  primaryLight: "#E8EEFE",
  primaryLightBlue: "#D6E4FC",
  text: "#0B1F3A",
  textSecondary: "#52668A",
  textMuted: "#8A9AB8",
  border: "#DCE3EF",
  lightBorder: "#E8ECF2",
  divider: "#ECEFF5",
  success: "#16A34A",
  successLight: "#DCFCE7",
  error: "#CF222E",
  errorLight: "#FEE2E2",
  warning: "#D97706",
  warningLight: "#FEF3C7",
  info: "#2563EB",
  infoLight: "#DBEAFE",
  neutrals: {
    white: "#FFFFFF",
    gray100: "#F9FAFB",
    gray200: "#F3F4F6",
    gray300: "#E5E7EB",
    gray400: "#9CA3AF",
    gray500: "#6B7280",
    gray600: "#4B5563",
    gray700: "#374151",
    gray800: "#1F2937",
    gray900: "#111827",
    black: "#000000",
    border: "#DCE3EF",
    lightBorder: "#E8ECF2",
  },
  primary: {
    blue: "#1E4FD8",
    navy: "#0B1F3A",
    light: "#E8EEFE",
  },
  text: {
    primary: "#0B1F3A",
    secondary: "#52668A",
    muted: "#8A9AB8",
  },
  status: {
    success: "#16A34A",
    error: "#CF222E",
    warning: "#D97706",
    info: "#2563EB",
    successLight: "#DCFCE7",
    errorLight: "#FEE2E2",
    warningLight: "#FEF3C7",
    infoLight: "#DBEAFE",
  },
};

const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  "6xl": 56,
};

const typography = StyleSheet.create({
  eyebrow: {
    fontSize: 13,
    fontWeight: "600" as any,
    letterSpacing: 1.2,
    textTransform: "uppercase" as any,
  },
  heading: {
    fontSize: 28,
    fontWeight: "700" as any,
    lineHeight: 34,
    color: colors.text,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.textSecondary,
  },
});

const fontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
};

const fontWeights = {
  regular: "400" as const,
  medium: "500" as const,
  semibold: "600" as const,
  bold: "700" as const,
};

const fontFamilies = {
  regular: "System" as const,
  medium: "System" as const,
  semibold: "System" as const,
  bold: "System" as const,
};

const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 28,
  full: 9999,
};

const shadows = {
  sm: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  lg: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
};

export { colors, spacing, typography, fontSizes, fontWeights, fontFamilies, borderRadius, shadows };
export default { colors, spacing, typography, borderRadius, shadows };

const styles = StyleSheet.create({
  illustration: { width: "100%", aspectRatio: 1, marginVertical: spacing.lg },
  illustrationImage: { width: "100%", height: "100%" },
});
