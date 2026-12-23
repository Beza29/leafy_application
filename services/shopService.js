import AsyncStorage from '@react-native-async-storage/async-storage';

// One list per user, so two accounts on the same phone do not share them.
const favoritesKey = (userId) => `leafy.favorites.${userId}`;
const cartKey = (userId) => `leafy.cart.${userId}`;
const ordersKey = (userId) => `leafy.orders.${userId}`;
const addressesKey = (userId) => `leafy.addresses.${userId}`;
const cardsKey = (userId) => `leafy.cards.${userId}`;
const remindersKey = (userId) => `leafy.reminders.${userId}`;
const gardenKey = (userId) => `leafy.garden.${userId}`;

async function readJson(key, fallback) {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

const writeJson = (key, value) =>
  AsyncStorage.setItem(key, JSON.stringify(value));

export const loadFavorites = (userId) => readJson(favoritesKey(userId), []);
export const loadCart = (userId) => readJson(cartKey(userId), []);
export const loadOrders = (userId) => readJson(ordersKey(userId), []);
export const loadAddresses = (userId) => readJson(addressesKey(userId), []);
export const loadCards = (userId) => readJson(cardsKey(userId), []);
export const loadReminders = (userId) => readJson(remindersKey(userId), []);
export const loadGarden = (userId) => readJson(gardenKey(userId), {});

export const saveFavorites = (userId, ids) =>
  writeJson(favoritesKey(userId), ids);
export const saveCart = (userId, items) => writeJson(cartKey(userId), items);
export const saveOrders = (userId, orders) =>
  writeJson(ordersKey(userId), orders);
export const saveAddresses = (userId, addresses) =>
  writeJson(addressesKey(userId), addresses);
export const saveCards = (userId, cards) => writeJson(cardsKey(userId), cards);
export const saveReminders = (userId, reminders) =>
  writeJson(remindersKey(userId), reminders);
export const saveGarden = (userId, lastMap) =>
  writeJson(gardenKey(userId), lastMap);
