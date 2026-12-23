import { useState } from 'react';
import { View, Text } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Screen from '../../components/Screen/Screen';
import ScreenHeader from '../../components/ScreenHeader/ScreenHeader';
import FormContainer from '../../components/FormContainer/FormContainer';
import AppInput from '../../components/AppInput/AppInput';
import AppButton from '../../components/AppButton/AppButton';
import OptionChip from '../../components/OptionChip/OptionChip';
import { useShop } from '../../context/ShopContext';
import {
  LABELS,
  EMPTY_ADDRESS,
  validateAddress,
  hasErrors,
  cleanAddress,
  newAddressId,
} from '../../utils/addresses';
import shared from '../shared.styles';

const AddressFormScreen = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { addresses, saveAddress } = useShop();
  const existing = id ? addresses.find((a) => a.id === String(id)) : null;

  const [values, setValues] = useState(
    existing
      ? {
          label: existing.label,
          fullName: existing.fullName,
          phone: existing.phone,
          street: existing.street,
          city: existing.city,
          postalCode: existing.postalCode,
        }
      : EMPTY_ADDRESS,
  );
  const [errors, setErrors] = useState({});

  const setField = (field) => (text) => {
    setValues((prev) => ({ ...prev, [field]: text }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSave = () => {
    const nextErrors = validateAddress(values);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) return;

    saveAddress({
      ...cleanAddress(values),
      id: existing ? existing.id : newAddressId(),
      isDefault: existing ? existing.isDefault : false,
    });
    router.back();
  };

  return (
    <Screen>
      <ScreenHeader title={existing ? 'Edit address' : 'New address'} />
      <FormContainer>
        <Text style={shared.sectionTitle}>Label</Text>
        <View style={shared.chipsRow}>
          {LABELS.map((label) => (
            <OptionChip
              key={label}
              label={label}
              selected={values.label === label}
              onPress={() => setField('label')(label)}
            />
          ))}
        </View>
        <AppInput
          label="Full name"
          value={values.fullName}
          onChangeText={setField('fullName')}
          error={errors.fullName}
          autoCapitalize="words"
        />
        <AppInput
          label="Phone"
          value={values.phone}
          onChangeText={setField('phone')}
          error={errors.phone}
          keyboardType="phone-pad"
        />
        <AppInput
          label="Street and number"
          value={values.street}
          onChangeText={setField('street')}
          error={errors.street}
          autoCapitalize="words"
        />
        <AppInput
          label="City"
          value={values.city}
          onChangeText={setField('city')}
          error={errors.city}
          autoCapitalize="words"
        />
        <AppInput
          label="Postal code"
          value={values.postalCode}
          onChangeText={setField('postalCode')}
          error={errors.postalCode}
        />
        <AppButton label="Save address" fullWidth onPress={handleSave} />
      </FormContainer>
    </Screen>
  );
};

export default AddressFormScreen;
