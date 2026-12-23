import { View, Text, ScrollView, Pressable, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import Screen from '../../components/Screen/Screen';
import Avatar from '../../components/Avatar/Avatar';
import IconButton from '../../components/IconButton/IconButton';
import StatTile from '../../components/StatTile/StatTile';
import MenuRow from '../../components/MenuRow/MenuRow';
import { useAuth } from '../../context/AuthContext';
import { useShop } from '../../context/ShopContext';
import { PROFILE_MENU } from '../../data/profileMenu';
import { colors, menuTints } from '../../constants/theme';
import styles from './AccountScreen.styles';

const AccountScreen = () => {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { favoriteIds, cartCount, orders } = useShop();

  const showComingSoon = (label) => {
    Alert.alert(label, 'This feature will be available in a later version.');
  };

  const openSettings = () => {
    Alert.alert('Settings', 'What would you like to do?', [
      { text: 'Log out', style: 'destructive', onPress: logout },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  return (
    <Screen edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.titleRow}>
          <Text style={styles.title}>Profile</Text>
          <IconButton
            icon="settings-outline"
            onPress={openSettings}
            accessibilityLabel="Settings"
          />
        </View>

        <View style={styles.profile}>
          <View style={styles.avatarWrapper}>
            <Avatar name={user.name} size={88} />
            <Pressable
              onPress={() => router.push('/edit-profile')}
              accessibilityRole="button"
              accessibilityLabel="Edit profile"
              style={styles.editBadge}
            >
              <Ionicons name="pencil" size={14} color={colors.surface} />
            </Pressable>
          </View>
          <View style={styles.identity}>
            <Text style={styles.name} numberOfLines={1}>
              {user.name}
            </Text>
            <Text style={styles.email} numberOfLines={1}>
              {user.email}
            </Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Plant lover · Member</Text>
            </View>
          </View>
        </View>

        <View style={styles.stats}>
                    <StatTile value={orders.length} label="Orders" />
          <StatTile value={favoriteIds.length} label="Favorites" />
          <StatTile value={cartCount} label="In cart" />
        </View>

        <View style={styles.menu}>
          {PROFILE_MENU.map((item, index) => (
            <MenuRow
              key={item.id}
              icon={item.icon}
              label={item.label}
              tint={menuTints[index % menuTints.length]}
              showDivider={index < PROFILE_MENU.length - 1}
              onPress={() =>
                item.route
                  ? router.push(item.route)
                  : showComingSoon(item.label)
              }
            />
          ))}
        </View>

        <Pressable
          onPress={logout}
          accessibilityRole="button"
          accessibilityLabel="Log out"
          style={({ pressed }) => [styles.logout, pressed && styles.pressed]}
        >
          <Ionicons name="log-out-outline" size={20} color={colors.favorite} />
          <Text style={styles.logoutLabel}>Log out</Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
};

export default AccountScreen;
