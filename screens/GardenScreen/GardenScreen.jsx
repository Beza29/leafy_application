import { View, Text, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import Screen from '../../components/Screen/Screen';
import ScreenHeader from '../../components/ScreenHeader/ScreenHeader';
import ProgressBar from '../../components/ProgressBar/ProgressBar';
import GardenCard from '../../components/GardenCard/GardenCard';
import AppButton from '../../components/AppButton/AppButton';
import { useGarden } from '../../hooks/useGarden';
import shared from '../shared.styles';
import styles from './GardenScreen.styles';

const GardenScreen = () => {
  const router = useRouter();
  const { items, progress, water, waterMany } = useGarden();
  const thirstyIds = items.filter((item) => item.thirsty).map((i) => i.plantId);

  return (
    <Screen>
      <ScreenHeader title="My garden" />
      <ScrollView
        contentContainerStyle={shared.content}
        showsVerticalScrollIndicator={false}
      >
        {items.length === 0 ? (
          <View style={shared.empty}>
            <Text style={shared.emptyText}>
              Your garden is empty. Plants you order appear here.
            </Text>
            <AppButton
              label="Browse plants"
              onPress={() => router.navigate('/home')}
            />
          </View>
        ) : (
          <>
            <View style={shared.card}>
              <Text style={styles.progressText}>
                {progress.done} of {progress.total} plants are watered
              </Text>
              <ProgressBar ratio={progress.ratio} />
              {thirstyIds.length > 0 && (
                <AppButton
                  label={`Water all (${thirstyIds.length})`}
                  fullWidth
                  onPress={() => waterMany(thirstyIds)}
                />
              )}
            </View>
            {items.map((item, index) => (
              <GardenCard
                key={item.plantId}
                item={item}
                index={index}
                onWater={water}
                onOpen={(plantId) => router.push(`/plant/${plantId}`)}
              />
            ))}
          </>
        )}
      </ScrollView>
    </Screen>
  );
};

export default GardenScreen;
