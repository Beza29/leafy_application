import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import Screen from '../../components/Screen/Screen';
import Logo from '../../components/Logo/Logo';
import Hero from '../../components/Hero/Hero';
import AppButton from '../../components/AppButton/AppButton';
import styles from './AuthScreen.styles';

const AuthScreen = () => {
  const router = useRouter();

  return (
    <Screen>
      <View style={styles.header}>
        <Logo />
      </View>
      <Hero
        image={require('../../assets/images/auth-illustration.png')}
        title="Let's grow together"
        description="Log in to continue, or create a free account to start your plant collection."
      />
      <View style={styles.actions}>
        <AppButton
          label="Login"
          fullWidth
          onPress={() => router.push('/login')}
        />
        <AppButton
          label="Create an account"
          variant="outline"
          fullWidth
          onPress={() => router.push('/register')}
        />
        <Text style={styles.terms}>
          By continuing you agree to our Terms of Service and Privacy Policy.
        </Text>
      </View>
    </Screen>
  );
};

export default AuthScreen;
