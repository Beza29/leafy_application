import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';

import Screen from '../../components/Screen/Screen';
import CartItem from '../../components/CartItem/CartItem';
import PromoCodeInput from '../../components/PromoCodeInput/PromoCodeInput';
import AppButton from '../../components/AppButton/AppButton';
import { useShop } from '../../context/ShopContext';
import { usePlants } from '../../hooks/usePlants';
import { usePromoCode } from '../../hooks/usePromoCode';
import { cartLines, cartTotal } from '../../utils/cart';
import { discountAmount } from '../../utils/promo';
import { colors, tileColors } from '../../constants/theme';
import styles from './CartScreen.styles';

const formatPrice = (value) => `€${value.toFixed(2)}`;

const CartScreen = () => {
  const router = useRouter();
  const { plants, loading } = usePlants();
  const { cartItems, addToCart, decrementInCart, removeFromCart } = useShop();
  const promo = usePromoCode();

  // Derived data: computed at each render, never stored.
  const lines = cartLines(cartItems, plants);
  const subtotal = cartTotal(cartItems, plants);
  const discount = discountAmount(subtotal, promo.applied);
  const total = subtotal - discount;

  const renderBody = () => {
    if (loading) {
      return <ActivityIndicator size="large" color={colors.primary} />;
    }

    if (lines.length === 0) {
      return (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Your cart is empty.</Text>
          <AppButton
            label="Browse plants"
            onPress={() => router.navigate('/home')}
          />
        </View>
      );
    }

    return (
      <>
        {lines.map(({ plant, qty }) => (
          <CartItem
            key={plant.id}
            plant={plant}
            quantity={qty}
            tileColor={tileColors[plants.indexOf(plant) % tileColors.length]}
            onIncrease={addToCart}
            onDecrease={decrementInCart}
            onRemove={removeFromCart}
          />
        ))}

        <PromoCodeInput
          value={promo.input}
          onChangeText={promo.changeInput}
          onApply={promo.apply}
          onRemove={promo.remove}
          appliedCode={promo.applied ? promo.applied.code : null}
          error={promo.error}
        />

        <View style={styles.summary}>
          <View style={styles.row}>
            <Text style={styles.label}>Subtotal</Text>
            <Text style={styles.value}>{formatPrice(subtotal)}</Text>
          </View>
          {promo.applied && (
            <View style={styles.row}>
              <Text style={styles.label}>
                Promo {promo.applied.code} (-{promo.applied.percent}%)
              </Text>
              <Text style={styles.free}>-{formatPrice(discount)}</Text>
            </View>
          )}
          <View style={styles.row}>
            <Text style={styles.label}>Delivery</Text>
            <Text style={styles.free}>Free</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatPrice(total)}</Text>
          </View>
        </View>
        <AppButton
          label="Checkout"
          fullWidth
          onPress={() =>
            router.push({
              pathname: '/checkout',
              params: promo.applied ? { promo: promo.applied.code } : {},
            })
          }
        />
      </>
    );
  };

  return (
    <Screen edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>My cart</Text>
        {renderBody()}
      </ScrollView>
    </Screen>
  );
};

export default CartScreen;
