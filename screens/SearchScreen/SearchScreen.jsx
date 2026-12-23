import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import Screen from '../../components/Screen/Screen';
import SearchBar from '../../components/SearchBar/SearchBar';
import IconButton from '../../components/IconButton/IconButton';
import CategoryChips from '../../components/CategoryChips/CategoryChips';
import PlantListItem from '../../components/PlantListItem/PlantListItem';
import { useShop } from '../../context/ShopContext';
import { usePlants } from '../../hooks/usePlants';
import { usePlantFilters } from '../../hooks/usePlantFilters';
import { CATEGORIES } from '../../data/categories';
import { colors, tileColors } from '../../constants/theme';
import styles from './SearchScreen.styles';

const SearchScreen = () => {
  const router = useRouter();
  const { favoriteIds, toggleFavorite, addToCart } = useShop();
  const { plants, loading } = usePlants();
  const filters = usePlantFilters(plants);

  const renderBody = () => {
    if (loading) {
      return <ActivityIndicator size="large" color={colors.primary} />;
    }
    if (filters.visiblePlants.length === 0) {
      return <Text style={styles.empty}>No plant matches your search.</Text>;
    }
    return filters.visiblePlants.map((plant) => (
      <PlantListItem
        key={plant.id}
        plant={plant}
        tileColor={tileColors[plants.indexOf(plant) % tileColors.length]}
        isFavorite={favoriteIds.includes(plant.id)}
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
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Search</Text>
        <View style={styles.searchRow}>
          <SearchBar value={filters.query} onChangeText={filters.setQuery} />
          <IconButton
            icon="swap-vertical-outline"
            variant={filters.sortByPrice ? 'primary' : 'light'}
            onPress={filters.toggleSort}
            accessibilityLabel="Sort by price"
          />
        </View>
        <CategoryChips
          categories={CATEGORIES}
          selected={filters.category}
          onSelect={filters.setCategory}
        />
        {renderBody()}
      </ScrollView>
    </Screen>
  );
};

export default SearchScreen;
