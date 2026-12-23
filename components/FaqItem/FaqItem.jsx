import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/theme';
import styles from './FaqItem.styles';

// An accordion row: tap the question to show or hide the answer.
const FaqItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.item}>
      <Pressable
        onPress={() => setOpen((current) => !current)}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        style={styles.header}
      >
        <Text style={styles.question}>{question}</Text>
        <Ionicons
          name={open ? 'chevron-up' : 'chevron-down'}
          size={20}
          color={colors.textSecondary}
        />
      </Pressable>
      {open && <Text style={styles.answer}>{answer}</Text>}
    </View>
  );
};

export default FaqItem;
