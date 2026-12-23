import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';

const USERS_KEY = 'leafy.users';
const SESSION_KEY = 'leafy.session';

async function readUsers() {
  const raw = await AsyncStorage.getItem(USERS_KEY);
  return raw ? JSON.parse(raw) : [];
}

async function hashPassword(password, salt) {
  return Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    salt + password,
  );
}

function toPublicUser(user) {
  return { id: user.id, name: user.name, email: user.email };
}

export async function register({ name, email, password }) {
  const users = await readUsers();
  const normalized = email.trim().toLowerCase();

  if (users.some((u) => u.email === normalized)) {
    throw new Error('An account with this email already exists.');
  }

  const salt = Crypto.randomUUID();
  const user = {
    id: Crypto.randomUUID(),
    name: name.trim(),
    email: normalized,
    salt,
    passwordHash: await hashPassword(password, salt),
  };

  await AsyncStorage.setItem(USERS_KEY, JSON.stringify([...users, user]));
  await AsyncStorage.setItem(SESSION_KEY, user.id);
  return toPublicUser(user);
}

export async function login({ email, password }) {
  const users = await readUsers();
  const normalized = email.trim().toLowerCase();
  const user = users.find((u) => u.email === normalized);

  if (!user) throw new Error('Incorrect email or password.');

  const hash = await hashPassword(password, user.salt);
  if (hash !== user.passwordHash) {
    throw new Error('Incorrect email or password.');
  }

  await AsyncStorage.setItem(SESSION_KEY, user.id);
  return toPublicUser(user);
}

export async function logout() {
  await AsyncStorage.removeItem(SESSION_KEY);
}

export async function restoreSession() {
  const id = await AsyncStorage.getItem(SESSION_KEY);
  if (!id) return null;

  const users = await readUsers();
  const user = users.find((u) => u.id === id);
  return user ? toPublicUser(user) : null;
}
