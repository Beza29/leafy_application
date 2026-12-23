import { useLocalSearchParams } from 'expo-router';
import CareGuideScreen from '../../screens/CareGuideScreen/CareGuideScreen';

export default function CareRoute() {
  const { id } = useLocalSearchParams();
  return <CareGuideScreen id={String(id)} />;
}
