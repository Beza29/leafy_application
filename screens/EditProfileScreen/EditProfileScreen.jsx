import { useState } from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import Screen from '../../components/Screen/Screen';
import ScreenHeader from '../../components/ScreenHeader/ScreenHeader';
import FormContainer from '../../components/FormContainer/FormContainer';
import Avatar from '../../components/Avatar/Avatar';
import AppInput from '../../components/AppInput/AppInput';
import AppButton from '../../components/AppButton/AppButton';
import { useAuth } from '../../context/AuthContext';
import { validateProfile, hasProfileErrors } from '../../utils/profile';
import shared from '../shared.styles';
import styles from './EditProfileScreen.styles';

const EditProfileScreen = () => {
  const router = useRouter();
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user.name);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    const nextErrors = validateProfile({ name });
    setErrors(nextErrors);
    if (hasProfileErrors(nextErrors)) return;

    setSaving(true);
    await updateProfile({ name: name.trim() });
    router.back();
  };

  return (
    <Screen>
      <ScreenHeader title="Edit profile" />
      <FormContainer>
        <View style={styles.avatar}>
          <Avatar name={name || user.name} size={96} />
        </View>
        <AppInput
          label="Name"
          value={name}
          onChangeText={(text) => {
            setName(text);
            setErrors({});
          }}
          error={errors.name}
          autoCapitalize="words"
        />
        <AppInput label="Email" value={user.email} editable={false} />
        <Text style={shared.label}>
          Your email is your login, so it cannot be changed here.
        </Text>
        <AppButton
          label="Save changes"
          fullWidth
          loading={saving}
          onPress={handleSave}
        />
      </FormContainer>
    </Screen>
  );
};

export default EditProfileScreen;
