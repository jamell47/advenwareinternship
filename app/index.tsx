import { useState, useEffect, useCallback, useRef } from 'react';
import { Animated, View, Text, StatusBar, StyleSheet } from 'react-native';
import { ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { OnboardingButton } from '../src/components/onboarding/OnboardingButton';
import { OnboardingIndicator } from '../src/components/onboarding/OnboardingIndicator';
import { ONBOARDING_SLIDES } from '../src/constants/onboarding';
import { markOnboardingSeen } from '../src/storage/onboarding';
import { onboardingScreenStyles } from './index.styles';

export default function OnboardingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [page, setPage] = useState(0);
  const total = ONBOARDING_SLIDES.length;

  const isFirst = page === 0;
  const isLast = page === total - 1;

  const bgOpacity = useRef(new Animated.Value(1)).current;
  const bgScale = useRef(new Animated.Value(1)).current;
  const cardOpacity = useRef(new Animated.Value(1)).current;
  const cardTranslateY = useRef(new Animated.Value(0)).current;
  const headingOpacity = useRef(new Animated.Value(1)).current;
  const headingTranslateY = useRef(new Animated.Value(0)).current;
  const descOpacity = useRef(new Animated.Value(1)).current;
  const descTranslateY = useRef(new Animated.Value(0)).current;
  const dotOpacity = useRef(new Animated.Value(1)).current;
  const dotTranslateY = useRef(new Animated.Value(0)).current;
  const buttonOpacity = useRef(new Animated.Value(1)).current;
  const buttonTranslateY = useRef(new Animated.Value(0)).current;

  const currentSlide = ONBOARDING_SLIDES[page];

  const animatePage = useCallback(() => {
    bgOpacity.setValue(0.4);
    bgScale.setValue(1.04);
    cardOpacity.setValue(0.3);
    cardTranslateY.setValue(30);
    headingOpacity.setValue(0);
    headingTranslateY.setValue(20);
    descOpacity.setValue(0);
    descTranslateY.setValue(20);
    dotOpacity.setValue(0);
    dotTranslateY.setValue(15);
    buttonOpacity.setValue(0);
    buttonTranslateY.setValue(20);

    Animated.parallel([
      Animated.timing(bgOpacity, { toValue: 1, duration: 350, useNativeDriver: true }),
      Animated.timing(bgScale, { toValue: 1, duration: 350, useNativeDriver: true }),
      Animated.parallel([
        Animated.parallel([
          Animated.timing(cardOpacity, { toValue: 1, duration: 300, useNativeDriver: true }),
          Animated.spring(cardTranslateY, { toValue: 0, friction: 11, tension: 110, useNativeDriver: true }),
        ]),
        Animated.sequence([
          Animated.delay(100),
          Animated.parallel([
            Animated.timing(headingOpacity, { toValue: 1, duration: 250, useNativeDriver: true }),
            Animated.timing(headingTranslateY, { toValue: 0, duration: 250, useNativeDriver: true }),
          ]),
          Animated.parallel([
            Animated.timing(descOpacity, { toValue: 1, duration: 250, useNativeDriver: true }),
            Animated.timing(descTranslateY, { toValue: 0, duration: 250, useNativeDriver: true }),
          ]),
          Animated.sequence([
            Animated.delay(50),
            Animated.parallel([
              Animated.timing(dotOpacity, { toValue: 1, duration: 200, useNativeDriver: true }),
              Animated.timing(dotTranslateY, { toValue: 0, duration: 200, useNativeDriver: true }),
            ]),
          ]),
          Animated.sequence([
            Animated.delay(50),
            Animated.parallel([
              Animated.timing(buttonOpacity, { toValue: 1, duration: 200, useNativeDriver: true }),
              Animated.timing(buttonTranslateY, { toValue: 0, duration: 200, useNativeDriver: true }),
            ]),
          ]),
        ]),
      ]),
    ]).start();
  }, [bgOpacity, bgScale, cardOpacity, cardTranslateY, headingOpacity, headingTranslateY, descOpacity, descTranslateY, dotOpacity, dotTranslateY, buttonOpacity, buttonTranslateY]);

  useEffect(() => {
    animatePage();
  }, [page]);

  const next = useCallback(() => {
    if (isLast) {
      onGetStarted();
    } else {
      setPage((p) => Math.min(p + 1, total - 1));
    }
  }, [isLast, total]);

  const skip = useCallback(() => {
    onGetStarted();
  }, []);

  const onGetStarted = useCallback(async () => {
    await markOnboardingSeen();
    router.replace('/post-onboarding');
  }, [router]);

  const slideImage = currentSlide.image;

  return (
    <GestureHandlerRootView style={onboardingScreenStyles.gestureRoot}>
      <View style={[onboardingScreenStyles.container, { paddingTop: insets.top }]}>
        <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
        <View style={onboardingScreenStyles.screen}>
          {/* Background Image with fade/scale animation */}
          <Animated.View
            style={[
              onboardingScreenStyles.bgWrapper,
              { opacity: bgOpacity, transform: [{ scale: bgScale }] },
            ]}
          >
            <ImageBackground
              source={slideImage}
              style={StyleSheet.absoluteFillObject}
              resizeMode="cover"
            />
          </Animated.View>

          {/* Dark blue overlay */}
          <LinearGradient
            colors={['rgba(11,31,58,0.3)', 'rgba(11,31,58,0.65)']}
            style={StyleSheet.absoluteFillObject}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
          />

          {/* Content */}
          <View style={onboardingScreenStyles.content}>
            {/* Top section: Branding or Progress */}
            <View style={onboardingScreenStyles.topSection}>
              {isFirst ? (
                <View style={onboardingScreenStyles.branding}>
                  <View style={onboardingScreenStyles.logoBadge}>
                    <Text style={onboardingScreenStyles.logoText}>ACL</Text>
                  </View>
                  <Text style={onboardingScreenStyles.brandName}>Advenware Career Link</Text>
                  <Text style={onboardingScreenStyles.brandTagline}>Your Future. Our Priority.</Text>
                </View>
              ) : (
                <View style={onboardingScreenStyles.progress}>
                  <Text style={onboardingScreenStyles.progressText}>{page + 1} / {total}</Text>
                  <View style={onboardingScreenStyles.progressLine} />
                </View>
              )}
            </View>

            {/* Spacer */}
            <View style={{ flex: 1 }} />

            {/* Glass Card */}
            <Animated.View
              style={[
                onboardingScreenStyles.glassCard,
                { opacity: cardOpacity, transform: [{ translateY: cardTranslateY }] },
              ]}
            >
              <BlurView
                intensity={28}
                tint="light"
                style={StyleSheet.absoluteFillObject}
                reductionFactor={1}
              />
              <View style={onboardingScreenStyles.glassCardBorder}>
                <View style={onboardingScreenStyles.glassCardInner}>
                  {/* Heading */}
                  <Animated.Text
                    style={[
                      onboardingScreenStyles.heading,
                      { opacity: headingOpacity, transform: [{ translateY: headingTranslateY }] },
                    ]}
                    numberOfLines={2}
                  >
                    {currentSlide.heading}
                  </Animated.Text>

                  {/* Description */}
                  <Animated.Text
                    style={[
                      onboardingScreenStyles.description,
                      { opacity: descOpacity, transform: [{ translateY: descTranslateY }] },
                    ]}
                  >
                    {currentSlide.description}
                  </Animated.Text>

                  {/* Pagination Dots */}
                  <Animated.View style={{ opacity: dotOpacity, transform: [{ translateY: dotTranslateY }] }}>
                    <OnboardingIndicator activeIndex={page} count={total} />
                  </Animated.View>

                  {/* Button */}
                  <Animated.View style={{ opacity: buttonOpacity, transform: [{ translateY: buttonTranslateY }] }}>
                    <OnboardingButton
                      title={isLast ? 'Get Started' : 'Next'}
                      variant="glass"
                      onPress={next}
                      style={onboardingScreenStyles.nextButton}
                    />
                  </Animated.View>

                  {/* Skip */}
                  <OnboardingButton
                    title="Skip"
                    variant="ghost"
                    onPress={skip}
                    style={onboardingScreenStyles.skipButton}
                  />
                </View>
              </View>
            </Animated.View>
          </View>
        </View>
      </View>
    </GestureHandlerRootView>
  );
}
