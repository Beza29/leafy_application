import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import TabBarIcon from '../../components/TabBarIcon/TabBarIcon';
import { useShop } from '../../context/ShopContext';
import { colors, layout, radius, shadow } from '../../constants/theme';

const TabsLayout = () => {
  const insets = useSafeAreaInsets();
  const { cartCount } = useShop();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          left: 24,
          right: 24,
          bottom: Math.max(insets.bottom, 12),
          height: layout.tabBarHeight,
          paddingTop: 0,
          paddingBottom: 0,
          borderTopWidth: 0,
          borderRadius: radius.pill,
          backgroundColor: colors.dark,
          ...shadow.floating,
        },
        tabBarItemStyle: {
          height: layout.tabBarHeight,
          alignItems: 'center',
          justifyContent: 'center',
        },
        sceneStyle: { backgroundColor: colors.background },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          tabBarIcon: ({ focused }) => <TabBarIcon name="home" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: ({ focused }) => <TabBarIcon name="search" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          tabBarIcon: ({ focused }) => <TabBarIcon name="heart" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabBarIcon name="bag" focused={focused} badge={cartCount} />
          ),
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          tabBarIcon: ({ focused }) => <TabBarIcon name="person" focused={focused} />,
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
