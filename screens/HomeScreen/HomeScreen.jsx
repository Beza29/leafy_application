import { View, Text, ScrollView, FlatList, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import Screen from '../../components/Screen/Screen';
import HomeHeader from '../../components/HomeHeader/HomeHeader';
import SearchBar from '../../components/SearchBar/SearchBar';
import IconButton from '../../components/IconButton/IconButton';
import PromoBanner from '../../components/PromoBanner/PromoBanner';
import CategoryChips from '../../components/CategoryChips/CategoryChips';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import PlantCard from '../../components/PlantCard/PlantCard';
import AppButton from '../../components/AppButton/AppButton';
import { useAuth } from '../../context/AuthContext';
import { useShop } from '../../context/ShopContext';
import { usePlants } from '../../hooks/usePlants';
import { usePlantFilters } from '../../hooks/usePlantFilters';
import { CATEGORIES } from '../../data/categories';
import { getGreeting } from '../../utils/greeting';
import { colors, tileColors } from '../../constants/theme';
import styles from './HomeScreen.styles';

const HomeScreen = () => {
  const router = useRouter();
  const { user } = useAuth();
  const { favoriteIds, cartCount, toggleFavorite, addToCart } = useShop();
  const { plants, loading, error, reload } = usePlants();
  const filters = usePlantFilters(plants);

  const renderPlants = () => {
    if (loading) {
      return <ActivityIndicator size="large" color={colors.primary} />;
    }
    if (error) {
      return (
        <View style={styles.message}>
          <Text style={styles.messageText}>{error}</Text>
          <AppButton label="Try again" onPress={reload} />
        </View>
      );
    }
    if (filters.visiblePlants.length === 0) {
      return (
        <View style={styles.message}>
          <Text style={styles.messageText}>No plant matches your search.</Text>
        </View>
      );
    }
    return (
      <FlatList
        data={filters.visiblePlants}
        keyExtractor={(plant) => plant.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <PlantCard
            plant={item}
            tileColor={tileColors[plants.indexOf(item) % tileColors.length]}
            isFavorite={favoriteIds.includes(item.id)}
            onToggleFavorite={toggleFavorite}
            onAddToCart={addToCart}
          />
        )}
      />
    );
  };

  return (
    <Screen edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <HomeHeader
          greeting={getGreeting()}
          name={user.name}
          cartCount={cartCount}
          onCartPress={() => router.navigate('/cart')}
        />
        <View style={styles.searchRow}>
          <SearchBar value={filters.query} onChangeText={filters.setQuery} />
          <IconButton
            icon="swap-vertical-outline"
            variant={filters.sortByPrice ? 'primary' : 'light'}
            onPress={filters.toggleSort}
            accessibilityLabel="Sort by price"
          />
        </View>
        <PromoBanner />
        <CategoryChips
          categories={CATEGORIES}
          selected={filters.category}
          onSelect={filters.setCategory}
        />
        <SectionHeader
          title={filters.sortByPrice ? 'Cheapest first' : 'Popular plants'}
        />
        {renderPlants()}
      </ScrollView>
    </Screen>
  );
};

export default HomeScreen;
