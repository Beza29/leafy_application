import { View, Text, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/theme';
import styles from './PromoCodeInput.styles';

const PromoCodeInput = ({
  value,
  onChangeText,
  onApply,
  onRemove,
  appliedCode,
  error,
}) => {
  if (appliedCode) {
    return (
      <View style={styles.applied}>
        <Ionicons name="pricetag" size={18} color={colors.primary} />
        <Text style={styles.appliedText}>Code {appliedCode} applied</Text>
        <Pressable
          onPress={onRemove}
          accessibilityRole="button"
          accessibilityLabel="Remove promo code"
          hitSlop={8}
        >
          <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <TextInput
          style={[styles.input, error && styles.inputError]}
          value={value}
          onChangeText={onChangeText}
          placeholder="Promo code"
          placeholderTextColor={colors.placeholder}
          autoCapitalize="characters"
          autoCorrect={false}
        />
        <Pressable
          onPress={onApply}
          accessibilityRole="button"
          accessibilityLabel="Apply promo code"
          style={({ pressed }) => [styles.apply, pressed && styles.pressed]}
        >
          <Text style={styles.applyLabel}>Apply</Text>
        </Pressable>
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
};

export default PromoCodeInput;
