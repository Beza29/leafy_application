import { createContext, useContext, useEffect, useState } from 'react';
import * as Haptics from 'expo-haptics';
import { useAuth } from './AuthContext';
import plants from '../data/plants.json';
import {
  loadFavorites,
  loadCart,
  loadOrders,
  loadAddresses,
  loadCards,
  loadReminders,
  loadGarden,
  saveFavorites,
  saveCart,
  saveOrders,
  saveAddresses,
  saveCards,
  saveReminders,
  saveGarden,
} from '../services/shopService';
import { addItem, decrementItem, removeItem, countItems } from '../utils/cart';
import { withNextStatus } from '../utils/orders';
import { upsertAddress, withoutAddress, withDefaultAddress } from '../utils/addresses';
import { addCard, removeCard, withDefaultCard } from '../utils/cards';
import {
  addReminder,
  removeReminder,
  toggleReminder,
} from '../utils/reminders';

const ShopContext = createContext(null);

export const ShopProvider = ({ children }) => {
  const { user } = useAuth();
  const userId = user ? user.id : null;

  const [favoriteIds, setFavoriteIds] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [cards, setCards] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [garden, setGarden] = useState({});

  // Which user the data in memory belongs to. We save only when it matches
  // the current user, so one account never overwrites another one.
  const [loadedFor, setLoadedFor] = useState(null);

  useEffect(() => {
    if (!userId) {
      setFavoriteIds([]);
      setCartItems([]);
      setOrders([]);
      setAddresses([]);
      setCards([]);
      setReminders([]);
      setGarden({});
      setLoadedFor(null);
      return undefined;
    }
    let cancelled = false;
    Promise.all([
      loadFavorites(userId),
      loadCart(userId),
      loadOrders(userId),
      loadAddresses(userId),
      loadCards(userId),
      loadReminders(userId),
      loadGarden(userId),
    ]).then(([fav, cart, ord, addr, crd, rem, gar]) => {
      if (cancelled) return;
      setFavoriteIds(fav);
      setCartItems(cart);
      setOrders(ord);
      setAddresses(addr);
      setCards(crd);
      setReminders(rem);
      setGarden(gar);
      setLoadedFor(userId);
    });
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const ready = userId && loadedFor === userId;

  useEffect(() => {
    if (ready) saveFavorites(userId, favoriteIds);
  }, [favoriteIds, ready, userId]);
  useEffect(() => {
    if (ready) saveCart(userId, cartItems);
  }, [cartItems, ready, userId]);
  useEffect(() => {
    if (ready) saveOrders(userId, orders);
  }, [orders, ready, userId]);
  useEffect(() => {
    if (ready) saveAddresses(userId, addresses);
  }, [addresses, ready, userId]);
  useEffect(() => {
    if (ready) saveCards(userId, cards);
  }, [cards, ready, userId]);
  useEffect(() => {
    if (ready) saveReminders(userId, reminders);
  }, [reminders, ready, userId]);
  useEffect(() => {
    if (ready) saveGarden(userId, garden);
  }, [garden, ready, userId]);

  const toggleFavorite = (id) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const addToCart = (id) => {
    const plant = plants.find((p) => p.id === id);
    const maxQty = plant ? plant.stock : 0;
    setCartItems((prev) => addItem(prev, id, maxQty));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };
  const decrementInCart = (id) => {
    setCartItems((prev) => decrementItem(prev, id));
  };
  const removeFromCart = (id) => {
    setCartItems((prev) => removeItem(prev, id));
  };

  // Orders
  const placeOrder = (order) => {
    setOrders((prev) => [order, ...prev]);
    setCartItems([]);
  };
  const advanceOrder = (id) => {
    setOrders((prev) => withNextStatus(prev, id));
  };

  // Addresses
  const saveAddress = (address) =>
    setAddresses((prev) => upsertAddress(prev, address));
  const deleteAddress = (id) =>
    setAddresses((prev) => withoutAddress(prev, id));
  const setDefaultAddress = (id) =>
    setAddresses((prev) => withDefaultAddress(prev, id));

  // Payment cards (demo)
  const saveCard = (card) => setCards((prev) => addCard(prev, card));
  const deleteCard = (id) => setCards((prev) => removeCard(prev, id));
  const setDefaultCard = (id) =>
    setCards((prev) => withDefaultCard(prev, id));

  // Reminders
  const saveReminder = (reminder) =>
    setReminders((prev) => addReminder(prev, reminder));
  const deleteReminder = (id) =>
    setReminders((prev) => removeReminder(prev, id));
  const switchReminder = (id) =>
    setReminders((prev) => toggleReminder(prev, id));

  const value = {
    favoriteIds,
    cartItems,
    cartCount: countItems(cartItems),
    orders,
    addresses,
    cards,
    reminders,
    garden,
    setGarden,
    toggleFavorite,
    addToCart,
    decrementInCart,
    removeFromCart,
    placeOrder,
    advanceOrder,
    saveAddress,
    deleteAddress,
    setDefaultAddress,
    saveCard,
    deleteCard,
    setDefaultCard,
    saveReminder,
    deleteReminder,
    switchReminder,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used inside a ShopProvider');
  }
  return context;
};
