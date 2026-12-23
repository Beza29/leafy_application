import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { STATUSES, statusIndex } from '../../utils/orders';
import { colors } from '../../constants/theme';
import styles from './OrderTimeline.styles';

// Vertical timeline: Processing -> Shipped -> Delivered.
// Steps up to the current status are green, the others are grey.
const OrderTimeline = ({ status }) => {
  const current = statusIndex(status);

  return (
    <View>
      {STATUSES.map((step, index) => {
        const reached = index <= current;
        const isLast = index === STATUSES.length - 1;
        return (
          <View key={step} style={styles.row}>
            <View style={styles.rail}>
              <View style={[styles.dot, reached && styles.dotReached]}>
                {reached && (
                  <Ionicons name="checkmark" size={14} color={colors.surface} />
                )}
              </View>
              {!isLast && (
                <View style={[styles.line, index < current && styles.lineReached]} />
              )}
            </View>
            <Text style={[styles.label, reached && styles.labelReached]}>
              {step}
            </Text>
          </View>
        );
      })}
    </View>
  );
};

export default OrderTimeline;
