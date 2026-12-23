import { useState } from 'react';
import { View, Text, TextInput, ScrollView } from 'react-native';
import Screen from '../../components/Screen/Screen';
import ScreenHeader from '../../components/ScreenHeader/ScreenHeader';
import FaqItem from '../../components/FaqItem/FaqItem';
import AppButton from '../../components/AppButton/AppButton';
import DemoNotice from '../../components/DemoNotice/DemoNotice';
import { FAQ } from '../../data/faq';
import { colors } from '../../constants/theme';
import shared from '../shared.styles';
import styles from './HelpScreen.styles';

const HelpScreen = () => {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (message.trim().length < 10) {
      setError('Please write at least 10 characters.');
      return;
    }
    // Demo: nothing is really sent.
    setSent(true);
    setMessage('');
    setError('');
  };

  return (
    <Screen>
      <ScreenHeader title="Help & support" />
      <ScrollView
        contentContainerStyle={shared.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={shared.sectionTitle}>Frequently asked questions</Text>
        {FAQ.map((item) => (
          <FaqItem key={item.id} question={item.question} answer={item.answer} />
        ))}

        <Text style={shared.sectionTitle}>Contact us</Text>
        {sent ? (
          <DemoNotice
            tint="green"
            icon="checkmark-circle"
            text="Thank you! Your message was received (demo: nothing is really sent)."
          />
        ) : (
          <View style={shared.card}>
            <TextInput
              style={[styles.input, error ? styles.inputError : null]}
              value={message}
              onChangeText={(text) => {
                setMessage(text);
                setError('');
              }}
              placeholder="How can we help you?"
              placeholderTextColor={colors.placeholder}
              multiline
              textAlignVertical="top"
            />
            {error ? <Text style={shared.error}>{error}</Text> : null}
            <AppButton label="Send message" fullWidth onPress={handleSend} />
          </View>
        )}
      </ScrollView>
    </Screen>
  );
};

export default HelpScreen;
