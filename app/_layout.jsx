import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { ShopProvider } from '../context/ShopContext';
import { colors } from '../constants/theme';

const RootNavigator = () => {
  const { user, loading } = useAuth();

  // Wait until the saved session has been read from storage.
  if (loading) return null;

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      {/* Only reachable when NOT logged in.
          After login, the user is sent to the Home tab. */}
      <Stack.Protected guard={!user} redirectTo="/home">
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding/[step]" />
        <Stack.Screen name="auth" />
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
      </Stack.Protected>

      {/* Only reachable when logged in */}
      <Stack.Protected guard={!!user}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="plant/[id]" />
        <Stack.Screen name="checkout" />
        <Stack.Screen name="orders" />
        <Stack.Screen name="order/[id]" />
        <Stack.Screen name="addresses" />
        <Stack.Screen name="address-form" />
        <Stack.Screen name="payments" />
        <Stack.Screen name="add-card" />
        <Stack.Screen name="reminders" />
        <Stack.Screen name="help" />
        <Stack.Screen name="edit-profile" />
        <Stack.Screen name="garden" />
        <Stack.Screen name="care/[id]" />
      </Stack.Protected>
    </Stack>
  );
};

const RootLayout = () => {
  return (
    <AuthProvider>
      <ShopProvider>
        <StatusBar style="dark" />
        <RootNavigator />
      </ShopProvider>
    </AuthProvider>
  );
};

export default RootLayout;
