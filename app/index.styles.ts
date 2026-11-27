import { StyleSheet } from 'react-native';
import { ViewStyle } from 'react-native';
import { colors, spacing, shadows } from '../src/api/config';

type Styles = {
  gestureRoot: ViewStyle;
  container: ViewStyle;
  screen: ViewStyle;
  bgWrapper: ViewStyle;
  content: ViewStyle;
  topSection: ViewStyle;
  branding: ViewStyle;
  logoBadge: ViewStyle;
  logoText: ViewStyle;
  brandName: ViewStyle;
  brandTagline: ViewStyle;
  progress: ViewStyle;
  progressText: ViewStyle;
  progressLine: ViewStyle;
  glassCard: ViewStyle;
  glassCardBorder: ViewStyle;
  glassCardInner: ViewStyle;
  heading: ViewStyle;
  description: ViewStyle;
  nextButton: ViewStyle;
  skipButton: ViewStyle;
};

export const onboardingScreenStyles: Styles = StyleSheet.create({
  gestureRoot: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  screen: {
    flex: 1,
    overflow: 'hidden',
  },
  bgWrapper: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  topSection: {
    paddingTop: spacing.xl,
    alignItems: 'center',
  },
  branding: {
    alignItems: 'center',
  },
  logoBadge: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
    shadowColor: '#1E4FD8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
  },
  logoText: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.neutrals.white,
    letterSpacing: -0.5,
  },
  brandName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 2,
    letterSpacing: 0.3,
  },
  brandTagline: {
    fontSize: 13,
    fontWeight: '400',
    color: 'rgba(255,255,255,0.7)',
    letterSpacing: 0.2,
  },
  progress: {
    alignItems: 'center',
  },
  progressText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: spacing.xs,
  },
  progressLine: {
    width: 40,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.primary,
  },
  glassCard: {
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.20)',
    ...shadows.md,
  },
  glassCardBorder: {
    borderRadius: 27,
    overflow: 'hidden',
    padding: spacing.md,
  },
  glassCardInner: {
    alignItems: 'center',
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    gap: spacing.md,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    lineHeight: 36,
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: 'rgba(255,255,255,0.75)',
    textAlign: 'center',
    paddingHorizontal: spacing.md,
  },
  nextButton: {
    marginTop: spacing.sm,
    width: '100%',
  },
  skipButton: {
    marginTop: spacing.xs,
    width: '100%',
  },
});
