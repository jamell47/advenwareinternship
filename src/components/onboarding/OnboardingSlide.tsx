import { useEffect, useRef, ReactNode } from 'react';
import {
  Animated,
  StyleSheet,
  View,
  Text,
  useWindowDimensions,
} from 'react-native';
import { colors, spacing, typography } from '../../api/config';

type OnboardingSlideProps = {
  index: number;
  total: number;
  children: ReactNode;
  onNext: () => void;
  isNextDisabled?: boolean;
};

export function OnboardingSlide({
  index,
  total,
  children,
  onNext,
  isNextDisabled = false,
}: OnboardingSlideProps) {
  const { width } = useWindowDimensions();
  const translateX = useRef(new Animated.Value(index * width)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.96)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(translateX, {
        toValue: 0,
        duration: 280,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 240,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 14,
        tension: 70,
        useNativeDriver: true,
      }),
    ]).start();
  }, [translateX, opacity, scale]);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          width,
          transform: [{ translateX }, { scale }],
          opacity,
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
});
