import { Pressable, Text } from 'react-native';
import styles from './OptionChip.styles';

// A selectable pill (frequency, time, address label...).
const OptionChip = ({ label, selected, onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={[styles.chip, selected && styles.chipSelected]}
    >
      <Text style={[styles.label, selected && styles.labelSelected]}>
        {label}
      </Text>
    </Pressable>
  );
};

export default OptionChip;
