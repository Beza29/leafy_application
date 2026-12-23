import { View, Text, Image, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

import IconButton from '../IconButton/IconButton';
import { plantImages } from '../../data/plantImages';
import { colors } from '../../constants/theme';
import styles from './PlantCard.styles';

const PlantCard = ({
  plant,
  tileColor,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  style,
}) => {
  const router = useRouter();
  const inStock = plant.stock > 0;

  return (
    <Pressable
      onPress={() => router.push(`/plant/${plant.id}`)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${plant.name}`}
      style={[styles.card, style]}
    >
      <View style={[styles.tile, { backgroundColor: tileColor }]}>
        <Image
          source={plantImages[plant.image]}
          style={styles.image}
          resizeMode="contain"
        />
        <View style={styles.favorite}>
          <IconButton
            icon={isFavorite ? 'heart' : 'heart-outline'}
            iconColor={isFavorite ? colors.favorite : colors.textPrimary}
            size="sm"
            onPress={() => onToggleFavorite(plant.id)}
            accessibilityLabel={
              isFavorite
                ? `Remove ${plant.name} from favorites`
                : `Add ${plant.name} to favorites`
            }
          />
        </View>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {plant.name}
        </Text>
        <Text style={[styles.subtitle, !inStock && styles.outOfStock]}>
          {inStock ? plant.type : 'Out of stock'}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.price}>€{plant.price.toFixed(2)}</Text>
          <IconButton
            icon="add"
            variant="primary"
            size="sm"
            disabled={!inStock}
            onPress={() => onAddToCart(plant.id)}
            accessibilityLabel={`Add ${plant.name} to cart`}
          />
        </View>
      </View>
    </Pressable>
  );
};

export default PlantCard;
