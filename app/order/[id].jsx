import { useLocalSearchParams } from 'expo-router';
import OrderDetailsScreen from '../../screens/OrderDetailsScreen/OrderDetailsScreen';

export default function OrderRoute() {
  const { id } = useLocalSearchParams();
  return <OrderDetailsScreen id={String(id)} />;
}
