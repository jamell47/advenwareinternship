export const ONBOARDING_SLIDES = [
  {
    id: 'welcome-1',
    image: require('../../assets/images/intern1.jpg'),
    heading: 'Find the Right\nInternship Opportunities',
    description: 'Browse and apply for internships from verified organisations across different fields and industries.',
  },
  {
    id: 'welcome-2',
    image: require('../../assets/images/intern2.jpg'),
    heading: 'Upload Your Documents',
    description: 'Submit the required documents, track your application status and get updates in real time.',
  },
  {
    id: 'welcome-3',
    image: require('../../assets/images/intern3.jpg'),
    heading: 'Pay Securely via M-Pesa',
    description: 'Use Daraja for fast, secure and reliable payments. Complete your application with ease.',
  },
] as const;

export type OnboardingSlideId = (typeof ONBOARDING_SLIDES)[number]['id'];

export const ONBOARDING_STORAGE_KEY = '@internship_has_seen_onboarding';
