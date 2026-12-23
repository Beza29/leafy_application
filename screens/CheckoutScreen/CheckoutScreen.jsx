import { View, Text, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Screen from '../../components/Screen/Screen';
import ScreenHeader from '../../components/ScreenHeader/ScreenHeader';
import AppButton from '../../components/AppButton/AppButton';
import DemoNotice from '../../components/DemoNotice/DemoNotice';
import { useShop } from '../../context/ShopContext';
import { usePlants } from '../../hooks/usePlants';
import { cartLines, cartTotal } from '../../utils/cart';
import { findPromo, discountAmount } from '../../utils/promo';
import { buildOrder } from '../../utils/orders';
import { formatPrice } from '../../utils/format';
import shared from '../shared.styles';

const CheckoutScreen = () => {
  const router = useRouter();
  const { promo: promoParam } = useLocalSearchParams();
  const { plants } = usePlants();
  const { cartItems, addresses, cards, placeOrder } = useShop();

  const lines = cartLines(cartItems, plants);
  const subtotal = cartTotal(cartItems, plants);
  const promo = promoParam ? findPromo(String(promoParam)) : null;
  const discount = discountAmount(subtotal, promo);
  const total = subtotal - discount;

  const address = addresses.find((a) => a.isDefault) || addresses[0];
  const card = cards.find((c) => c.isDefault) || cards[0];

  const handlePlace = () => {
    const order = buildOrder({
      lines,
      subtotal,
      discount,
      promoCode: promo ? promo.code : null,
      now: new Date(),
    });
    placeOrder(order);
    router.replace(`/order/${order.id}`);
  };

  if (lines.length === 0) {
    return (
      <Screen>
        <ScreenHeader title="Checkout" />
        <View style={shared.empty}>
          <Text style={shared.emptyText}>Your cart is empty.</Text>
          <AppButton label="Browse plants" onPress={() => router.navigate('/home')} />
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <ScreenHeader title="Checkout" />
      <ScrollView
        contentContainerStyle={shared.content}
        showsVerticalScrollIndicator={false}
      >
        <DemoNotice text="Demo checkout: no real payment is made." />

        <Text style={shared.sectionTitle}>Delivery address</Text>
        <View style={shared.card}>
          {address ? (
            <>
              <Text style={shared.value}>{address.fullName}</Text>
              <Text style={shared.label}>
                {address.street}, {address.postalCode} {address.city}
              </Text>
            </>
          ) : (
            <Text style={shared.label}>No address saved yet.</Text>
          )}
          <Text style={shared.link} onPress={() => router.push('/addresses')}>
            {address ? 'Change address' : 'Add an address'}
          </Text>
        </View>

        <Text style={shared.sectionTitle}>Payment</Text>
        <View style={shared.card}>
          {card ? (
            <Text style={shared.value}>
              {card.brand} •••• {card.last4}
            </Text>
          ) : (
            <Text style={shared.label}>No card saved yet.</Text>
          )}
          <Text style={shared.link} onPress={() => router.push('/payments')}>
            {card ? 'Change card' : 'Add a card'}
          </Text>
        </View>

        <Text style={shared.sectionTitle}>Order summary</Text>
        <View style={shared.card}>
          {lines.map(({ plant, qty }) => (
            <View key={plant.id} style={shared.row}>
              <Text style={shared.label}>
                {plant.name} × {qty}
              </Text>
              <Text style={shared.value}>{formatPrice(plant.price * qty)}</Text>
            </View>
          ))}
          <View style={shared.divider} />
          <View style={shared.row}>
            <Text style={shared.label}>Subtotal</Text>
            <Text style={shared.value}>{formatPrice(subtotal)}</Text>
          </View>
          {promo && (
            <View style={shared.row}>
              <Text style={shared.label}>Promo {promo.code}</Text>
              <Text style={shared.free}>-{formatPrice(discount)}</Text>
            </View>
          )}
          <View style={shared.row}>
            <Text style={shared.label}>Delivery</Text>
            <Text style={shared.free}>Free</Text>
          </View>
          <View style={shared.divider} />
          <View style={shared.row}>
            <Text style={shared.total}>Total</Text>
            <Text style={shared.total}>{formatPrice(total)}</Text>
          </View>
        </View>

        {(!address || !card) && (
          <Text style={shared.error}>
            Add a delivery address and a card to place the order.
          </Text>
        )}
        <AppButton
          label="Place order"
          fullWidth
          disabled={!address || !card}
          onPress={handlePlace}
        />
      </ScrollView>
    </Screen>
  );
};

export default CheckoutScreen;
