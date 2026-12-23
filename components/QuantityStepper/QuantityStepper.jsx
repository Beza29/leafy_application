import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/theme';
import styles from './QuantityStepper.styles';

// Controlled component: the value lives in the parent.
const QuantityStepper = ({ value, min = 1, max = 99, onChange }) => {
  const canDecrease = value > min;
  const canIncrease = value < max;

  return (
    <View style={styles.row}>
      <Pressable
        onPress={() => onChange(value - 1)}
        disabled={!canDecrease}
        accessibilityRole="button"
        accessibilityLabel="Decrease quantity"
        style={[styles.button, !canDecrease && styles.disabled]}
      >
        <Ionicons name="remove" size={18} color={colors.textPrimary} />
      </Pressable>
      <Text style={styles.value}>{value}</Text>
      <Pressable
        onPress={() => onChange(value + 1)}
        disabled={!canIncrease}
        accessibilityRole="button"
        accessibilityLabel="Increase quantity"
        style={[styles.button, !canIncrease && styles.disabled]}
      >
        <Ionicons name="add" size={18} color={colors.textPrimary} />
      </Pressable>
    </View>
  );
};

export default QuantityStepper;
