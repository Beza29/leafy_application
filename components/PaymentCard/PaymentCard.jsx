import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/theme';
import styles from './PaymentCard.styles';

// Shows only what is stored: brand, last 4 digits, holder and expiry.
const PaymentCard = ({ card, onDelete, onSetDefault }) => {
  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <Text style={styles.brand}>{card.brand}</Text>
        {card.isDefault && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Default</Text>
          </View>
        )}
      </View>
      <Text style={styles.number}>•••• •••• •••• {card.last4}</Text>
      <View style={styles.bottom}>
        <View>
          <Text style={styles.small}>Card holder</Text>
          <Text style={styles.value}>{card.holder}</Text>
        </View>
        <View>
          <Text style={styles.small}>Expires</Text>
          <Text style={styles.value}>{card.expiry}</Text>
        </View>
      </View>
      <View style={styles.actions}>
        {!card.isDefault && (
          <Pressable
            onPress={() => onSetDefault(card.id)}
            accessibilityRole="button"
            accessibilityLabel={`Make card ending ${card.last4} the default`}
          >
            <Text style={styles.link}>Set as default</Text>
          </Pressable>
        )}
        <Pressable
          onPress={() => onDelete(card.id)}
          accessibilityRole="button"
          accessibilityLabel={`Delete card ending ${card.last4}`}
          hitSlop={8}
        >
          <Ionicons name="trash-outline" size={20} color={colors.surface} />
        </Pressable>
      </View>
    </View>
  );
};

export default PaymentCard;
