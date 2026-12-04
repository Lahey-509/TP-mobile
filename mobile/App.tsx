import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './src/firebaseConfig'; // initialise Firebase en premier
import { activerNotifications } from './src/services/notifications';
import { Connexion } from './src/ecrans/Connexion';
import { Liste } from './src/ecrans/Liste';
import { Fiche } from './src/ecrans/Fiche';
import { Formulaire } from './src/ecrans/Formulaire';
import type { Routes } from './src/navigation';

const Pile = createNativeStackNavigator<Routes>();

export default function App() {
  // undefined = on ne sait pas encore ; null = déconnecté
  const [user, setUser] = useState<User | null | undefined>(undefined);

  useEffect(() => onAuthStateChanged(auth, setUser), []);
  useEffect(() => { activerNotifications(); }, []);

  if (user === undefined) {
    return <View style={{ flex: 1, justifyContent: 'center' }}><ActivityIndicator /></View>;
  }

  return (
    <NavigationContainer>
      <Pile.Navigator>
        {user ? (
          <>
            <Pile.Screen name="Liste" component={Liste} options={{ title: 'RetrouveTout' }} />
            <Pile.Screen name="Fiche" component={Fiche} />
            <Pile.Screen name="Formulaire" component={Formulaire} options={{ title: 'Nouvelle annonce' }} />
          </>
        ) : (
          <Pile.Screen name="Connexion" component={Connexion} options={{ title: 'RetrouveTout' }} />
        )}
      </Pile.Navigator>
    </NavigationContainer>
  );
}
