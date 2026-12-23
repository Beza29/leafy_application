import { View, Text } from 'react-native';
import styles from './StatTile.styles';

const StatTile = ({ value, label }) => {
  return (
    <View style={styles.tile}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
};

export default StatTile;
