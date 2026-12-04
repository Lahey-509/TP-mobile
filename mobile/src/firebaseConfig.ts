import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from 'firebase/app';
// @ts-ignore : la fonction existe, mais son type n'est pas toujours détecté
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';

// À REMPLACER par la configuration de VOTRE application Web (console Firebase)
const firebaseConfig = {
  apiKey: 'A_REMPLACER',
  authDomain: 'A_REMPLACER',
  projectId: 'A_REMPLACER',
  appId: 'A_REMPLACER',
};

export const app = initializeApp(firebaseConfig);

// AsyncStorage garde l'utilisateur connecté après fermeture de l'application
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
