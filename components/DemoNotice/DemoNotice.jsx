import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { infoTints } from '../../constants/theme';
import styles from './DemoNotice.styles';

// A coloured banner that explains something (demo mode, how it works...).
const DemoNotice = ({ text, tint = 'yellow', icon = 'information-circle' }) => {
  const colorSet = infoTints[tint];
  return (
    <View style={[styles.box, { backgroundColor: colorSet.background }]}>
      <Ionicons name={icon} size={20} color={colorSet.icon} />
      <Text style={[styles.text, { color: colorSet.icon }]}>{text}</Text>
    </View>
  );
};

export default DemoNotice;
