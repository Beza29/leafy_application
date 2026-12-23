import { useLocalSearchParams } from 'expo-router';
import PlantDetailsScreen from '../../screens/PlantDetailsScreen/PlantDetailsScreen';

export default function PlantRoute() {
  const { id } = useLocalSearchParams();
  return <PlantDetailsScreen id={String(id)} />;
}
