import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import Screen from '../../components/Screen/Screen';
import ScreenHeader from '../../components/ScreenHeader/ScreenHeader';
import OrderCard from '../../components/OrderCard/OrderCard';
import AppButton from '../../components/AppButton/AppButton';
import { useShop } from '../../context/ShopContext';
import shared from '../shared.styles';

const OrdersScreen = () => {
  const router = useRouter();
  const { orders } = useShop();

  return (
    <Screen>
      <ScreenHeader title="My orders" />
      <ScrollView
        contentContainerStyle={shared.content}
        showsVerticalScrollIndicator={false}
      >
        {orders.length === 0 ? (
          <View style={shared.empty}>
            <Text style={shared.emptyText}>You have no order yet.</Text>
            <AppButton
              label="Browse plants"
              onPress={() => router.navigate('/home')}
            />
          </View>
        ) : (
          orders.map((order) => (
            <Pressable
              key={order.id}
              onPress={() => router.push(`/order/${order.id}`)}
              accessibilityRole="button"
              accessibilityLabel={`Open order ${order.id}`}
            >
              <OrderCard order={order} />
            </Pressable>
          ))
        )}
      </ScrollView>
    </Screen>
  );
};

export default OrdersScreen;
