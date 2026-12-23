import { Pressable, Text, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/theme';
import styles from './AppButton.styles';

const AppButton = ({
  label,
  onPress,
  variant = 'primary',
  icon,
  fullWidth = false,
  loading = false,
  disabled = false,
}) => {
  const isOutline = variant === 'outline';
  const textColor = isOutline ? colors.primary : colors.surface;
  const inactive = loading || disabled;

  return (
    <Pressable
      onPress={onPress}
      disabled={inactive}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.base,
        isOutline ? styles.outline : styles.primary,
        fullWidth && styles.fullWidth,
        inactive && styles.disabled,
        pressed && styles.pressed,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <>
          <Text style={[styles.label, { color: textColor }]}>{label}</Text>
          {icon && <Ionicons name={icon} size={20} color={textColor} />}
        </>
      )}
    </Pressable>
  );
};

export default AppButton;
