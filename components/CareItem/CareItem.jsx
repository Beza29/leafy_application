import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { infoTints } from '../../constants/theme';
import styles from './CareItem.styles';

const TINT_BY_ICON = {
  'sunny-outline': infoTints.yellow,
  'water-outline': infoTints.blue,
  'layers-outline': infoTints.green,
  'cloud-outline': infoTints.blue,
};

const CareItem = ({ icon, label, value }) => {
  const tint = TINT_BY_ICON[icon] || infoTints.green;
  return (
    <View style={styles.row}>
      <View style={[styles.iconTile, { backgroundColor: tint.background }]}>
        <Ionicons name={icon} size={22} color={tint.icon} />
      </View>
      <View style={styles.texts}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );
};

export default CareItem;
