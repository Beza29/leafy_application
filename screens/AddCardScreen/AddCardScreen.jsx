import { useState } from 'react';
import { useRouter } from 'expo-router';
import Screen from '../../components/Screen/Screen';
import ScreenHeader from '../../components/ScreenHeader/ScreenHeader';
import FormContainer from '../../components/FormContainer/FormContainer';
import AppInput from '../../components/AppInput/AppInput';
import AppButton from '../../components/AppButton/AppButton';
import DemoNotice from '../../components/DemoNotice/DemoNotice';
import { useShop } from '../../context/ShopContext';
import {
  formatCardNumber,
  formatExpiry,
  onlyDigits,
  validateCard,
  hasErrors,
  buildCard,
  newCardId,
} from '../../utils/cards';

const AddCardScreen = () => {
  const router = useRouter();
  const { saveCard } = useShop();
  const [values, setValues] = useState({
    number: '',
    holder: '',
    expiry: '',
    cvv: '',
  });
  const [errors, setErrors] = useState({});

  const setField = (field, format) => (text) => {
    setValues((prev) => ({ ...prev, [field]: format ? format(text) : text }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSave = () => {
    const nextErrors = validateCard(values);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) return;
    // buildCard keeps only the brand, last 4 digits, holder and expiry.
    saveCard(buildCard(values, newCardId()));
    router.back();
  };

  return (
    <Screen>
      <ScreenHeader title="Add a card" />
      <FormContainer>
        <DemoNotice text="Demo only. Try the test number 4242 4242 4242 4242." />
        <AppInput
          label="Card number"
          value={values.number}
          onChangeText={setField('number', formatCardNumber)}
          error={errors.number}
          keyboardType="number-pad"
          placeholder="4242 4242 4242 4242"
        />
        <AppInput
          label="Name on the card"
          value={values.holder}
          onChangeText={setField('holder')}
          error={errors.holder}
          autoCapitalize="words"
        />
        <AppInput
          label="Expiry date"
          value={values.expiry}
          onChangeText={setField('expiry', formatExpiry)}
          error={errors.expiry}
          keyboardType="number-pad"
          placeholder="MM/YY"
        />
        <AppInput
          label="Security code"
          value={values.cvv}
          onChangeText={setField('cvv', (t) => onlyDigits(t).slice(0, 4))}
          error={errors.cvv}
          keyboardType="number-pad"
          secureTextEntry
          placeholder="123"
        />
        <AppButton label="Save card" fullWidth onPress={handleSave} />
      </FormContainer>
    </Screen>
  );
};

export default AddCardScreen;
