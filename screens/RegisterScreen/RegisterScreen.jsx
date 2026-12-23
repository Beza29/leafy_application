import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import Screen from '../../components/Screen/Screen';
import BackButton from '../../components/BackButton/BackButton';
import FormContainer from '../../components/FormContainer/FormContainer';
import AppInput from '../../components/AppInput/AppInput';
import AppButton from '../../components/AppButton/AppButton';
import { useAuth } from '../../context/AuthContext';
import {
  validateName,
  validateEmail,
  validatePassword,
  validateConfirm,
} from '../../utils/validators';
import styles from '../LoginScreen/LoginScreen.styles';

const RegisterScreen = () => {
  const router = useRouter();
  const { register } = useAuth();
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
  });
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
      name: validateName(values.name),
      email: validateEmail(values.email),
      password: validatePassword(values.password),
      confirm: validateConfirm(values.password, values.confirm),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    setSubmitting(true);
    try {
      await register(values);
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
          <Text style={styles.title}>Create account</Text>
          <Text style={styles.subtitle}>Start your plant collection.</Text>
        </View>
        <AppInput
          label="Name"
          value={values.name}
          onChangeText={setField('name')}
          error={errors.name}
          autoCapitalize="words"
          placeholder="Your name"
        />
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
          placeholder="At least 6 characters"
        />
        <AppInput
          label="Confirm password"
          value={values.confirm}
          onChangeText={setField('confirm')}
          error={errors.confirm}
          secureTextEntry
          placeholder="Repeat your password"
        />
        {formError ? <Text style={styles.formError}>{formError}</Text> : null}
        <AppButton
          label="Create account"
          fullWidth
          loading={submitting}
          onPress={handleSubmit}
        />
        <View style={styles.switchRow}>
          <Text style={styles.switchText}>Already have an account? </Text>
          <Pressable onPress={() => router.replace('/login')}>
            <Text style={styles.switchLink}>Login</Text>
          </Pressable>
        </View>
      </FormContainer>
    </Screen>
  );
};

export default RegisterScreen;
