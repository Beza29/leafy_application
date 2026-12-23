import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from './PlantFact.styles';

// A small tile: an icon, a label and a value (Height, Water, Light...).
const PlantFact = ({ icon, label, value, tint }) => {
  return (
    <View style={styles.tile}>
      <View style={[styles.iconTile, { backgroundColor: tint.background }]}>
        <Ionicons name={icon} size={20} color={tint.icon} />
      </View>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value} numberOfLines={2}>
        {value}
      </Text>
    </View>
  );
};

export default PlantFact;
