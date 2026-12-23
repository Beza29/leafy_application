import { useState } from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Screen from '../../components/Screen/Screen';
import BackButton from '../../components/BackButton/BackButton';
import IconButton from '../../components/IconButton/IconButton';
import PlantFact from '../../components/PlantFact/PlantFact';
import QuantityStepper from '../../components/QuantityStepper/QuantityStepper';
import AppButton from '../../components/AppButton/AppButton';
import CenteredMessage from '../../components/CenteredMessage/CenteredMessage';
import { useShop } from '../../context/ShopContext';
import { getPlantById } from '../../services/plantService';
import { plantImages } from '../../data/plantImages';
import { capitalize } from '../../utils/format';
import { colors, infoTints, tileColors } from '../../constants/theme';
import styles from './PlantDetailsScreen.styles';

const PlantDetailsScreen = ({ id }) => {
  const router = useRouter();
  const { favoriteIds, toggleFavorite, addToCart } = useShop();
  const [quantity, setQuantity] = useState(1);
  const plant = getPlantById(id);

  if (!plant) {
    return (
      <Screen>
        <BackButton />
        <CenteredMessage text="This plant does not exist." />
      </Screen>
    );
  }

  const inStock = plant.stock > 0;
  const isFavorite = favoriteIds.includes(plant.id);
  const tileColor = tileColors[(Number(plant.id) - 1) % tileColors.length];

  const handleAdd = () => {
    for (let i = 0; i < quantity; i += 1) addToCart(plant.id);
    router.navigate('/cart');
  };

  return (
    <Screen edges={['top', 'bottom']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topBar}>
          <BackButton />
          <IconButton
            icon={isFavorite ? 'heart' : 'heart-outline'}
            iconColor={isFavorite ? colors.favorite : colors.textPrimary}
            onPress={() => toggleFavorite(plant.id)}
            accessibilityLabel={
              isFavorite ? 'Remove from favorites' : 'Add to favorites'
            }
          />
        </View>

        <View style={[styles.tile, { backgroundColor: tileColor }]}>
          <Image
            source={plantImages[plant.image]}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        <View style={styles.titleRow}>
          <View style={styles.titleBlock}>
            <Text style={styles.name}>{plant.name}</Text>
            <Text style={styles.type}>{capitalize(plant.type)} plant</Text>
          </View>
          <View style={styles.rating}>
            <Ionicons name="star" size={16} color="#F59E0B" />
            <Text style={styles.ratingText}>{plant.rating}</Text>
          </View>
        </View>

        <View style={styles.facts}>
          <PlantFact
            icon="resize-outline"
            label="Height"
            value={plant.height}
            tint={infoTints.green}
          />
          <PlantFact
            icon="water-outline"
            label="Water"
            value={plant.water}
            tint={infoTints.blue}
          />
          <PlantFact
            icon="sunny-outline"
            label="Light"
            value={plant.light}
            tint={infoTints.yellow}
          />
        </View>

        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.paragraph}>{plant.description}</Text>

        <Text style={styles.sectionTitle}>Care</Text>
        <Text style={styles.paragraph}>{plant.care}</Text>

        <Text style={styles.sectionTitle}>
          Reviews ({plant.reviews ? plant.reviews.length : 0})
        </Text>
        {(plant.reviews || []).map((review) => (
          <View key={`${review.author}-${review.comment}`} style={styles.review}>
            <View style={styles.reviewHeader}>
              <Text style={styles.reviewAuthor}>{review.author}</Text>
              <View style={styles.rating}>
                <Ionicons name="star" size={14} color="#F59E0B" />
                <Text style={styles.ratingText}>{review.rating}</Text>
              </View>
            </View>
            <Text style={styles.reviewComment}>{review.comment}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Text style={styles.priceLabel}>Total</Text>
          <Text style={styles.price}>
            €{(plant.price * quantity).toFixed(2)}
          </Text>
        </View>
        {inStock ? (
          <>
            <QuantityStepper
              value={quantity}
              min={1}
              max={plant.stock}
              onChange={setQuantity}
            />
            <View style={styles.addButton}>
              <AppButton label="Add" onPress={handleAdd} fullWidth />
            </View>
          </>
        ) : (
          <Text style={styles.outOfStock}>Out of stock</Text>
        )}
      </View>
    </Screen>
  );
};

export default PlantDetailsScreen;
