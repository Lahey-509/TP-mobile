import { useCallback, useState } from 'react';
import { Alert, FlatList, Image, Pressable, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { signOut } from 'firebase/auth';
import { executeQuery, QueryFetchPolicy } from 'firebase/data-connect';
import { listerSignalementsRef, ListerSignalementsData } from '../generated';
import { auth } from '../firebaseConfig';
import { sourceImage } from '../services/images';
import type { Routes } from '../navigation';
import { Bouton } from '../Bouton';
import { styles } from '../styles';

export function Liste({ navigation }: NativeStackScreenProps<Routes, 'Liste'>) {
  const [annonces, setAnnonces] = useState<ListerSignalementsData['signalements']>([]);
  const [chargement, setChargement] = useState(false);

  // Lit les annonces sur le serveur (sans cache)
  const charger = useCallback(async () => {
    setChargement(true);
    try {
      const { data } = await executeQuery(listerSignalementsRef(), { fetchPolicy: QueryFetchPolicy.SERVER_ONLY });
      setAnnonces(data.signalements);
    } catch (erreur) {
      Alert.alert('Erreur de chargement', (erreur as Error).message);
    } finally {
      setChargement(false);
    }
  }, []);

  // Recharge à chaque retour sur cet écran
  useFocusEffect(useCallback(() => { charger(); }, [charger]));

  return (
    <FlatList
      contentContainerStyle={styles.page}
      data={annonces}
      keyExtractor={(a) => a.id}
      refreshing={chargement}
      onRefresh={charger}
      ListHeaderComponent={<Bouton texte="Publier une annonce" onPress={() => navigation.navigate('Formulaire')} />}
      ListEmptyComponent={<Text>Aucune annonce pour le moment.</Text>}
      ListFooterComponent={<Text style={styles.lien} onPress={() => signOut(auth)}>Se déconnecter</Text>}
      renderItem={({ item }) => (
        <Pressable style={styles.carte} onPress={() => navigation.navigate('Fiche', { id: item.id })}>
          <Image style={styles.vignette} source={sourceImage(item.miniature)} />
          <View style={{ flex: 1 }}>
            <Text style={styles.titre}>{item.titre}</Text>
            <Text>{item.type === 'PERDU' ? 'Perdu' : 'Trouvé'} · {item.lieu}</Text>
            {item.resolu && <Text>✅ Résolu</Text>}
          </View>
        </Pressable>
      )}
    />
  );
}
