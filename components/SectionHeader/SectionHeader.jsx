import { View, Text, Pressable } from 'react-native';
import styles from './SectionHeader.styles';

const SectionHeader = ({ title, actionLabel, onActionPress }) => {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
      {actionLabel && (
        <Pressable onPress={onActionPress} accessibilityRole="button">
          <Text style={styles.action}>{actionLabel}</Text>
        </Pressable>
      )}
    </View>
  );
};

export default SectionHeader;
