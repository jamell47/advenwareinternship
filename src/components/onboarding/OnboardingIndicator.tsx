import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '../../api/config';

type OnboardingIndicatorProps = {
  activeIndex: number;
  count: number;
};

export function OnboardingIndicator({ activeIndex, count }: OnboardingIndicatorProps) {
  return (
    <View style={styles.row}>
      {Array.from({ length: count }).map((_, index) => {
        const isActive = index === activeIndex;
        return (
          <View
            key={index}
            style={[
              styles.dot,
              isActive && styles.dotActive,
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  dotActive: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
});
