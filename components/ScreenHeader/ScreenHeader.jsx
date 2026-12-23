import { View, Text } from 'react-native';
import BackButton from '../BackButton/BackButton';
import styles from './ScreenHeader.styles';

// Back button + title, used on every secondary screen.
const ScreenHeader = ({ title, right }) => {
  return (
    <View style={styles.row}>
      <BackButton />
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      <View style={styles.right}>{right}</View>
    </View>
  );
};

export default ScreenHeader;
