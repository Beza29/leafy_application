import { View, Text, Image, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import QuantityStepper from '../QuantityStepper/QuantityStepper';
import { plantImages } from '../../data/plantImages';
import { colors } from '../../constants/theme';
import styles from './CartItem.styles';

const CartItem = ({
  plant,
  quantity,
  tileColor,
  onIncrease,
  onDecrease,
  onRemove,
}) => {
  return (
    <View style={styles.card}>
      <View style={[styles.tile, { backgroundColor: tileColor }]}>
        <Image
          source={plantImages[plant.image]}
          style={styles.image}
          resizeMode="contain"
        />
      </View>
      <View style={styles.info}>
        <View style={styles.top}>
          <Text style={styles.name} numberOfLines={1}>
            {plant.name}
          </Text>
          <Pressable
            onPress={() => onRemove(plant.id)}
            accessibilityRole="button"
            accessibilityLabel={`Remove ${plant.name} from cart`}
            hitSlop={8}
          >
            <Ionicons name="trash-outline" size={20} color={colors.favorite} />
          </Pressable>
        </View>
        <Text style={styles.price}>€{(plant.price * quantity).toFixed(2)}</Text>
        <QuantityStepper
          value={quantity}
          min={1}
          max={plant.stock}
          onChange={(next) =>
            next > quantity ? onIncrease(plant.id) : onDecrease(plant.id)
          }
        />
      </View>
    </View>
  );
};

export default CartItem;
