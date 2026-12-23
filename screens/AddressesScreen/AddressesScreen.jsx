import { View, Text, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import Screen from '../../components/Screen/Screen';
import ScreenHeader from '../../components/ScreenHeader/ScreenHeader';
import AddressCard from '../../components/AddressCard/AddressCard';
import AppButton from '../../components/AppButton/AppButton';
import { useShop } from '../../context/ShopContext';
import shared from '../shared.styles';

const AddressesScreen = () => {
  const router = useRouter();
  const { addresses, deleteAddress, setDefaultAddress } = useShop();

  const confirmDelete = (id) => {
    Alert.alert('Delete address', 'Do you want to delete this address?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteAddress(id) },
    ]);
  };

  return (
    <Screen>
      <ScreenHeader title="Delivery addresses" />
      <ScrollView
        contentContainerStyle={shared.content}
        showsVerticalScrollIndicator={false}
      >
        {addresses.length === 0 && (
          <View style={shared.empty}>
            <Text style={shared.emptyText}>You have no saved address yet.</Text>
          </View>
        )}
        {addresses.map((address) => (
          <AddressCard
            key={address.id}
            address={address}
            onEdit={(id) =>
              router.push({ pathname: '/address-form', params: { id } })
            }
            onDelete={confirmDelete}
            onSetDefault={setDefaultAddress}
          />
        ))}
        <AppButton
          label="Add an address"
          icon="add"
          fullWidth
          onPress={() => router.push('/address-form')}
        />
      </ScrollView>
    </Screen>
  );
};

export default AddressesScreen;
