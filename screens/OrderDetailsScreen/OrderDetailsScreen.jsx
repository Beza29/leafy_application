import { View, Text, Image, ScrollView } from 'react-native';
import Screen from '../../components/Screen/Screen';
import ScreenHeader from '../../components/ScreenHeader/ScreenHeader';
import OrderTimeline from '../../components/OrderTimeline/OrderTimeline';
import AppButton from '../../components/AppButton/AppButton';
import CenteredMessage from '../../components/CenteredMessage/CenteredMessage';
import { useShop } from '../../context/ShopContext';
import { plantImages } from '../../data/plantImages';
import { tileColors } from '../../constants/theme';
import { orderNumber, formatOrderDate, STATUSES } from '../../utils/orders';
import { formatPrice } from '../../utils/format';
import shared from '../shared.styles';
import styles from './OrderDetailsScreen.styles';

const OrderDetailsScreen = ({ id }) => {
  const { orders, advanceOrder } = useShop();
  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <Screen>
        <ScreenHeader title="Order" />
        <CenteredMessage text="This order does not exist." />
      </Screen>
    );
  }

  const isDelivered = order.status === STATUSES[STATUSES.length - 1];

  return (
    <Screen>
      <ScreenHeader title={orderNumber(order)} />
      <ScrollView
        contentContainerStyle={shared.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={shared.label}>Placed on {formatOrderDate(order.createdAt)}</Text>

        <Text style={shared.sectionTitle}>Tracking</Text>
        <View style={shared.card}>
          <OrderTimeline status={order.status} />
          {!isDelivered && (
            <AppButton
              label="Advance status (demo)"
              variant="outline"
              fullWidth
              onPress={() => advanceOrder(order.id)}
            />
          )}
        </View>

        <Text style={shared.sectionTitle}>Items</Text>
        <View style={shared.card}>
          {order.items.map((item, index) => (
            <View key={item.plantId} style={styles.item}>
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
                <Text style={shared.value}>{item.name}</Text>
                <Text style={shared.label}>Quantity: {item.qty}</Text>
              </View>
              <Text style={shared.value}>{formatPrice(item.price * item.qty)}</Text>
            </View>
          ))}
        </View>

        <View style={shared.card}>
          <View style={shared.row}>
            <Text style={shared.label}>Subtotal</Text>
            <Text style={shared.value}>{formatPrice(order.subtotal)}</Text>
          </View>
          {order.promoCode && (
            <View style={shared.row}>
              <Text style={shared.label}>Promo {order.promoCode}</Text>
              <Text style={shared.free}>-{formatPrice(order.discount)}</Text>
            </View>
          )}
          <View style={shared.row}>
            <Text style={shared.label}>Delivery</Text>
            <Text style={shared.free}>Free</Text>
          </View>
          <View style={shared.divider} />
          <View style={shared.row}>
            <Text style={shared.total}>Total</Text>
            <Text style={shared.total}>{formatPrice(order.total)}</Text>
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
};

export default OrderDetailsScreen;
