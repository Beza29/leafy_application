import { View, Text, Image } from 'react-native';
import { plantImages } from '../../data/plantImages';
import { tileColors } from '../../constants/theme';
import { orderNumber, formatOrderDate } from '../../utils/orders';
import { formatPrice } from '../../utils/format';
import styles from './OrderCard.styles';

const OrderCard = ({ order }) => {
  const itemCount = order.items.reduce((sum, item) => sum + item.qty, 0);
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.number}>{orderNumber(order)}</Text>
          <Text style={styles.date}>{formatOrderDate(order.createdAt)}</Text>
        </View>
        <View style={styles.status}>
          <Text style={styles.statusText}>{order.status}</Text>
        </View>
      </View>
      <View style={styles.thumbs}>
        {order.items.slice(0, 4).map((item, index) => (
          <View
            key={item.plantId}
            style={[
              styles.thumb,
              { backgroundColor: tileColors[index % tileColors.length] },
            ]}
          >
            <Image
              source={plantImages[item.image]}
              style={styles.thumbImage}
              resizeMode="contain"
            />
          </View>
        ))}
      </View>
      <View style={styles.footer}>
        <Text style={styles.count}>
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
        </Text>
        <Text style={styles.total}>{formatPrice(order.total)}</Text>
      </View>
    </View>
  );
};

export default OrderCard;
