import { View, Text, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import Screen from '../../components/Screen/Screen';
import ScreenHeader from '../../components/ScreenHeader/ScreenHeader';
import PaymentCard from '../../components/PaymentCard/PaymentCard';
import DemoNotice from '../../components/DemoNotice/DemoNotice';
import AppButton from '../../components/AppButton/AppButton';
import { useShop } from '../../context/ShopContext';
import shared from '../shared.styles';

const PaymentMethodsScreen = () => {
  const router = useRouter();
  const { cards, deleteCard, setDefaultCard } = useShop();

  const confirmDelete = (id) => {
    Alert.alert('Delete card', 'Do you want to delete this card?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteCard(id) },
    ]);
  };

  return (
    <Screen>
      <ScreenHeader title="Payment methods" />
      <ScrollView
        contentContainerStyle={shared.content}
        showsVerticalScrollIndicator={false}
      >
        <DemoNotice text="Demo only: no real payment is made. Only the last 4 digits are saved, never the full number or the security code." />
        {cards.length === 0 && (
          <View style={shared.empty}>
            <Text style={shared.emptyText}>You have no saved card yet.</Text>
          </View>
        )}
        {cards.map((card) => (
          <PaymentCard
            key={card.id}
            card={card}
            onDelete={confirmDelete}
            onSetDefault={setDefaultCard}
          />
        ))}
        <AppButton
          label="Add a card"
          icon="add"
          fullWidth
          onPress={() => router.push('/add-card')}
        />
      </ScrollView>
    </Screen>
  );
};

export default PaymentMethodsScreen;
