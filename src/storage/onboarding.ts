import AsyncStorage from '@react-native-async-storage/async-storage';

export const ONBOARDING_KEY = '@internship_has_seen_onboarding';

export type OnboardingStorage = {
  hasSeenOnboarding: boolean;
};

const DEFAULT_ONBOARDING: OnboardingStorage = {
  hasSeenOnboarding: false,
};

export async function getOnboardingStorage(): Promise<OnboardingStorage> {
  try {
    const raw = await AsyncStorage.getItem(ONBOARDING_KEY);
    if (!raw) {
      return DEFAULT_ONBOARDING;
    }
    const parsed = JSON.parse(raw) as OnboardingStorage;
    if (typeof parsed.hasSeenOnboarding !== 'boolean') {
      return DEFAULT_ONBOARDING;
    }
    return parsed;
  } catch {
    return DEFAULT_ONBOARDING;
  }
}

export async function setHasSeenOnboarding(value: boolean): Promise<boolean> {
  try {
    await AsyncStorage.setItem(
      ONBOARDING_KEY,
      JSON.stringify({ hasSeenOnboarding: value })
    );
    return true;
  } catch {
    return false;
  }
}

export async function markOnboardingSeen(): Promise<boolean> {
  return setHasSeenOnboarding(true);
}
