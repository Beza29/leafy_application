import { View, Text, Image, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { plantImages } from '../../data/plantImages';
import { colors, tileColors } from '../../constants/theme';
import styles from './GardenCard.styles';

const GardenCard = ({ item, index, onWater, onOpen }) => {
  const router = useRouter();

  return (
    <Pressable
      onPress={() => onOpen(item.plantId)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${item.name}`}
      style={styles.card}
    >
      <View
        style={[
          styles.tile,
          { backgroundColor: tileColors[index % tileColors.length] },
        ]}
      >
        <Image
          source={plantImages[item.image]}
          style={styles.image}
          resizeMode="contain"
        />
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {item.name}
          {item.qty > 1 ? ` ×${item.qty}` : ''}
        </Text>
        <Text style={[styles.status, item.thirsty && styles.thirsty]}>
          {item.status}
        </Text>
        <View style={styles.footerRow}>
          <Pressable
            onPress={() => router.push(`/care/${item.plantId}`)}
            accessibilityRole="button"
            accessibilityLabel={`Care guide for ${item.name}`}
            hitSlop={8}
          >
            <Text style={styles.link}>Care guide</Text>
          </Pressable>
        </View>
      </View>
      <Pressable
        onPress={() => onWater(item.plantId)}
        accessibilityRole="button"
        accessibilityLabel={`Water ${item.name}`}
        style={({ pressed }) => [
          styles.water,
          item.thirsty && styles.waterActive,
          pressed && styles.pressed,
        ]}
      >
        <Ionicons
          name="water"
          size={22}
          color={item.thirsty ? colors.surface : colors.primary}
        />
      </Pressable>
    </Pressable>
  );
};

export default GardenCard;
