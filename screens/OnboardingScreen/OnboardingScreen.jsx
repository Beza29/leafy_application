import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import Screen from '../../components/Screen/Screen';
import Logo from '../../components/Logo/Logo';
import Hero from '../../components/Hero/Hero';
import PaginationDots from '../../components/PaginationDots/PaginationDots';
import AppButton from '../../components/AppButton/AppButton';
import { ONBOARDING_SLIDES } from '../../data/onboardingSlides';
import styles from './OnboardingScreen.styles';

const OnboardingScreen = ({ step }) => {
  const router = useRouter();
  const slide = ONBOARDING_SLIDES[step - 1];
  const isLast = step === ONBOARDING_SLIDES.length;

  const goToAuth = () => {
    if (router.canDismiss()) router.dismissAll();
    router.replace('/auth');
  };

  const handleNext = () => {
    if (isLast) goToAuth();
    else router.push(`/onboarding/${step + 1}`);
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Logo />
        {!isLast && (
          <Pressable onPress={goToAuth} accessibilityRole="button">
            <Text style={styles.skip}>Skip</Text>
          </Pressable>
        )}
      </View>
      <Hero
        image={slide.image}
        title={slide.title}
        description={slide.description}
        tags={slide.tags}
      />
      <View style={styles.footer}>
        <PaginationDots total={ONBOARDING_SLIDES.length} current={step} />
        <AppButton
          label={isLast ? 'Get started' : 'Next'}
          icon="arrow-forward"
          onPress={handleNext}
        />
      </View>
    </Screen>
  );
};

export default OnboardingScreen;
