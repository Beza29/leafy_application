import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/theme';
import styles from './AddressCard.styles';

const AddressCard = ({ address, onEdit, onDelete, onSetDefault }) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.labelRow}>
          <Ionicons name="location" size={18} color={colors.primary} />
          <Text style={styles.label}>{address.label}</Text>
          {address.isDefault && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Default</Text>
            </View>
          )}
        </View>
        <View style={styles.actions}>
          <Pressable
            onPress={() => onEdit(address.id)}
            accessibilityRole="button"
            accessibilityLabel={`Edit ${address.label} address`}
            hitSlop={8}
          >
            <Ionicons name="create-outline" size={20} color={colors.textPrimary} />
          </Pressable>
          <Pressable
            onPress={() => onDelete(address.id)}
            accessibilityRole="button"
            accessibilityLabel={`Delete ${address.label} address`}
            hitSlop={8}
          >
            <Ionicons name="trash-outline" size={20} color={colors.favorite} />
          </Pressable>
        </View>
      </View>
      <Text style={styles.name}>{address.fullName}</Text>
      <Text style={styles.line}>{address.street}</Text>
      <Text style={styles.line}>
        {address.postalCode} {address.city}
      </Text>
      <Text style={styles.line}>{address.phone}</Text>
      {!address.isDefault && (
        <Pressable
          onPress={() => onSetDefault(address.id)}
          accessibilityRole="button"
          accessibilityLabel={`Make ${address.label} the default address`}
        >
          <Text style={styles.link}>Set as default</Text>
        </Pressable>
      )}
    </View>
  );
};

export default AddressCard;
