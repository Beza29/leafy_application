import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { infoTints } from '../../constants/theme';
import styles from './InfoTag.styles';

// A small floating card: an icon tile, a title and a subtitle.
// "position" is a style object such as { top: '8%', left: 0 }.
const InfoTag = ({ icon, title, subtitle, tint = 'green', position }) => {
  const colorSet = infoTints[tint];
  return (
    <View style={[styles.card, position]}>
      <View style={[styles.iconTile, { backgroundColor: colorSet.background }]}>
        <Ionicons name={icon} size={18} color={colorSet.icon} />
      </View>
      <View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </View>
  );
};

export default InfoTag;
