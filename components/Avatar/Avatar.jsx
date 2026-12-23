import { View, Text } from 'react-native';
import styles from './Avatar.styles';

const Avatar = ({ name, size = 48 }) => {
  const initial = name.trim().charAt(0).toUpperCase();

  return (
    <View
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      <Text style={[styles.initial, { fontSize: size * 0.4 }]}>{initial}</Text>
    </View>
  );
};

export default Avatar;
