import { useRef, useCallback } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Animated, ViewStyle } from 'react-native';
import { colors, spacing } from '../../api/config';

type OnboardingButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'glass';
  disabled?: boolean;
  style?: ViewStyle;
};

export function OnboardingButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  style,
}: OnboardingButtonProps) {
  const isPrimary = variant === 'primary';
  const isSecondary = variant === 'secondary';
  const isGlass = variant === 'glass';
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePress = useCallback(() => {
    if (disabled) return;
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.97, duration: 100, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
    ]).start();
    onPress();
  }, [disabled, onPress, scaleAnim]);

  return (
    <Animated.View style={[style, { transform: [{ scale: scaleAnim }] }]}>
      <TouchableOpacity
        onPress={handlePress}
        disabled={disabled}
        activeOpacity={0.85}
        style={[
          styles.base,
          { alignSelf: 'stretch' },
          isPrimary && styles.primary,
          isSecondary && styles.secondary,
          isGlass && styles.glass,
          disabled && styles.disabled,
        ]}
      >
        <Text
          style={[
            styles.label,
            isPrimary && styles.primaryLabel,
            isSecondary && styles.secondaryLabel,
            isGlass && styles.glassLabel,
          ]}
          numberOfLines={1}
        >
          {title}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    height: 54,
  },
  primary: {
    backgroundColor: colors.primary,
    shadowColor: '#0B1F3A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 6,
  },
  secondary: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  glass: {
    backgroundColor: 'rgba(30,79,216,0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    shadowColor: '#1E4FD8',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 5,
  },
  disabled: {
    backgroundColor: colors.divider,
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
  },
  primaryLabel: {
    color: '#FFFFFF',
  },
  secondaryLabel: {
    color: colors.text,
  },
  glassLabel: {
    color: '#FFFFFF',
  },
});
