import { View } from 'react-native';
import styles from './PaginationDots.styles';

const PaginationDots = ({ total, current }) => {
  return (
    <View style={styles.row}>
      {Array.from({ length: total }, (_, index) => (
        <View
          key={index}
          style={[styles.dot, index + 1 === current && styles.dotActive]}
        />
      ))}
    </View>
  );
};

export default PaginationDots;
