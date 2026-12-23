import { View, Text, Switch, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { frequencyLabel } from '../../utils/reminders';
import { colors } from '../../constants/theme';
import styles from './ReminderCard.styles';

const ReminderCard = ({ reminder, onToggle, onDelete }) => {
  return (
    <View style={styles.card}>
      <View style={styles.iconTile}>
        <Ionicons name="water" size={22} color={colors.primary} />
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {reminder.plantName}
        </Text>
        <Text style={styles.detail}>
          {frequencyLabel(reminder.everyDays)} · {reminder.time}
        </Text>
        <Text style={[styles.next, !reminder.enabled && styles.paused]}>
          {reminder.enabled ? `Next: ${reminder.nextText}` : 'Paused'}
        </Text>
      </View>
      <View style={styles.actions}>
        <Switch
          value={reminder.enabled}
          onValueChange={() => onToggle(reminder.id)}
          trackColor={{ true: colors.primary, false: colors.dotInactive }}
        />
        <Pressable
          onPress={() => onDelete(reminder.id)}
          accessibilityRole="button"
          accessibilityLabel={`Delete reminder for ${reminder.plantName}`}
          hitSlop={8}
        >
          <Ionicons name="trash-outline" size={20} color={colors.favorite} />
        </Pressable>
      </View>
    </View>
  );
};

export default ReminderCard;
