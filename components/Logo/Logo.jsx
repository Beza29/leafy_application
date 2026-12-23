import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/theme';
import styles from './Logo.styles';

const Logo = () => {
  return (
    <View style={styles.row}>
      <View style={styles.mark}>
        <Ionicons name="leaf" size={20} color={colors.surface} />
      </View>
      <Text style={styles.name}>Leafy</Text>
    </View>
  );
};

export default Logo;
