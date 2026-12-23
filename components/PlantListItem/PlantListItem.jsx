import { View, Text, Image, Pressable } from 'react-native';
import IconButton from '../IconButton/IconButton';
import { plantImages } from '../../data/plantImages';
import { capitalize } from '../../utils/format';
import { colors } from '../../constants/theme';
import styles from './PlantListItem.styles';

const PlantListItem = ({
  plant,
  tileColor,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onPress,
}) => {
  const inStock = plant.stock > 0;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Open ${plant.name}`}
      style={styles.card}
    >
      <View style={[styles.tile, { backgroundColor: tileColor }]}>
        <Image
          source={plantImages[plant.image]}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {plant.name}
        </Text>
        <Text
          style={[styles.subtitle, !inStock && styles.outOfStock]}
          numberOfLines={1}
        >
          {inStock
            ? `${capitalize(plant.type)} · ${plant.light}`
            : 'Out of stock'}
        </Text>
        <Text style={styles.price}>€{plant.price.toFixed(2)}</Text>
      </View>

      <View style={styles.actions}>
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
        <IconButton
          icon="add"
          variant="primary"
          size="sm"
          disabled={!inStock}
          onPress={() => onAddToCart(plant.id)}
          accessibilityLabel={`Add ${plant.name} to cart`}
        />
      </View>
    </Pressable>
  );
};

export default PlantListItem;
