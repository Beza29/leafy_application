import { View } from 'react-native';
import styles from './ProgressBar.styles';

// ratio: a number between 0 and 1
const ProgressBar = ({ ratio }) => {
  const percent = `${Math.round(Math.min(Math.max(ratio, 0), 1) * 100)}%`;
  return (
    <View style={styles.track}>
      <View style={[styles.fill, { width: percent }]} />
    </View>
  );
};

export default ProgressBar;
