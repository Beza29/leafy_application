import { Redirect, useLocalSearchParams } from 'expo-router';
import OnboardingScreen from '../../screens/OnboardingScreen/OnboardingScreen';
import { ONBOARDING_SLIDES } from '../../data/onboardingSlides';

export default function OnboardingRoute() {
  const { step } = useLocalSearchParams();
  const number = Number(step);

  if (!Number.isInteger(number) || number < 1 || number > ONBOARDING_SLIDES.length) {
    return <Redirect href="/onboarding/1" />;
  }
  return <OnboardingScreen step={number} />;
}
