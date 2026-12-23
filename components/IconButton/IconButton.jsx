import { Pressable, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/theme';
import styles from './IconButton.styles';

const ICON_SIZES = { sm: 18, md: 22, lg: 24 };

const IconButton = ({
  icon,
  onPress,
  variant = 'light',
  size = 'md',
  badge,
  iconColor,
  disabled = false,
  accessibilityLabel,
}) => {
  const defaultColor = variant === 'light' ? colors.textPrimary : colors.surface;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        styles[size],
        disabled && styles.disabled,
        pressed && styles.pressed,
      ]}
    >
      <Ionicons
        name={icon}
        size={ICON_SIZES[size]}
        color={iconColor || defaultColor}
      />
      {badge > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge > 9 ? '9+' : badge}</Text>
        </View>
      )}
    </Pressable>
  );
};

export default IconButton;
