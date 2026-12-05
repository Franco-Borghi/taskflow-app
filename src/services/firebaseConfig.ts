import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
	apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
	authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
	projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
	storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
	messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
	appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

const missingKeys = Object.entries(firebaseConfig)
	.filter(([, value]) => !value)
	.map(([key]) => key);

if (missingKeys.length > 0) {
	throw new Error(
		`Missing Firebase config: ${missingKeys.join(', ')}. Copy .env.example to .env, fill in the values and restart Expo.`,
	);
}

const isFirstInitialization = getApps().length === 0;

const app = isFirstInitialization ? initializeApp(firebaseConfig) : getApp();

export const auth = isFirstInitialization
	? initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) })
	: getAuth(app);

export const db = getFirestore(app);
