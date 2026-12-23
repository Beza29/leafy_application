import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import Screen from '../../components/Screen/Screen';
import PlantListItem from '../../components/PlantListItem/PlantListItem';
import AppButton from '../../components/AppButton/AppButton';
import { useShop } from '../../context/ShopContext';
import { usePlants } from '../../hooks/usePlants';
import { colors, tileColors } from '../../constants/theme';
import styles from './FavoritesScreen.styles';

const FavoritesScreen = () => {
  const router = useRouter();
  const { favoriteIds, toggleFavorite, addToCart } = useShop();
  const { plants, loading } = usePlants();

  // Derived data: the favourite plants, computed at each render.
  const favorites = plants.filter((plant) => favoriteIds.includes(plant.id));

  const renderBody = () => {
    if (loading) {
      return <ActivityIndicator size="large" color={colors.primary} />;
    }
    if (favorites.length === 0) {
      return (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>
            You have no favourite plant yet. Tap the heart on a plant to save it.
          </Text>
          <AppButton
            label="Browse plants"
            onPress={() => router.navigate('/home')}
          />
        </View>
      );
    }
    return favorites.map((plant) => (
      <PlantListItem
        key={plant.id}
        plant={plant}
        tileColor={tileColors[plants.indexOf(plant) % tileColors.length]}
        isFavorite
        onToggleFavorite={toggleFavorite}
        onAddToCart={addToCart}
        onPress={() => router.push(`/plant/${plant.id}`)}
      />
    ));
  };

  return (
    <Screen edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Favorites</Text>
        {renderBody()}
      </ScrollView>
    </Screen>
  );
};

export default FavoritesScreen;
