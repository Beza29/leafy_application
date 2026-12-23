import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import Screen from '../../components/Screen/Screen';
import BackButton from '../../components/BackButton/BackButton';
import FormContainer from '../../components/FormContainer/FormContainer';
import AppInput from '../../components/AppInput/AppInput';
import AppButton from '../../components/AppButton/AppButton';
import { useAuth } from '../../context/AuthContext';
import { validateEmail, validatePassword } from '../../utils/validators';
import styles from './LoginScreen.styles';

const LoginScreen = () => {
  const router = useRouter();
  const { login } = useAuth();
  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const setField = (field) => (text) => {
    setValues((prev) => ({ ...prev, [field]: text }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
    setFormError('');
  };

  const handleSubmit = async () => {
    const nextErrors = {
      email: validateEmail(values.email),
      password: validatePassword(values.password),
    };
    setErrors(nextErrors);
    if (nextErrors.email || nextErrors.password) return;

    setSubmitting(true);
    try {
      await login(values);
    } catch (error) {
      setFormError(error.message);
      setSubmitting(false);
    }
  };

  return (
    <Screen>
      <View style={styles.header}>
        <BackButton />
      </View>
      <FormContainer>
        <View style={styles.titleBlock}>
          <Text style={styles.title}>Welcome back</Text>
          <Text style={styles.subtitle}>Log in to your Leafy account.</Text>
        </View>
        <AppInput
          label="Email"
          value={values.email}
          onChangeText={setField('email')}
          error={errors.email}
          keyboardType="email-address"
          autoComplete="email"
          placeholder="you@example.com"
        />
        <AppInput
          label="Password"
          value={values.password}
          onChangeText={setField('password')}
          error={errors.password}
          secureTextEntry
          placeholder="Your password"
        />
        {formError ? <Text style={styles.formError}>{formError}</Text> : null}
        <AppButton
          label="Login"
          fullWidth
          loading={submitting}
          onPress={handleSubmit}
        />
        <View style={styles.switchRow}>
          <Text style={styles.switchText}>No account yet? </Text>
          <Pressable onPress={() => router.replace('/register')}>
            <Text style={styles.switchLink}>Create one</Text>
          </Pressable>
        </View>
      </FormContainer>
    </Screen>
  );
};

export default LoginScreen;
