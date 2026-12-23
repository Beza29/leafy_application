import AsyncStorage from '@react-native-async-storage/async-storage';

const profileKey = (userId) => `leafy.profile.${userId}`;

export async function loadProfile(userId) {
  try {
    const raw = await AsyncStorage.getItem(profileKey(userId));
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

// Merges the changes with what is already saved, then returns the result.
export async function saveProfile(userId, changes) {
  const current = await loadProfile(userId);
  const next = { ...current, ...changes };
  await AsyncStorage.setItem(profileKey(userId), JSON.stringify(next));
  return next;
}
