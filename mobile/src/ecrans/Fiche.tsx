import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { executeQuery, QueryFetchPolicy } from 'firebase/data-connect';
import { detailSignalementRef, marquerResolu, DetailSignalementData } from '../generated';
import { auth } from '../firebaseConfig';
import { sourceImage } from '../services/images';
import type { Routes } from '../navigation';
import { Bouton } from '../Bouton';
import { styles } from '../styles';

export function Fiche({ route }: NativeStackScreenProps<Routes, 'Fiche'>) {
  const { id } = route.params;
  const [annonce, setAnnonce] = useState<DetailSignalementData['signalement']>();
  const [chargement, setChargement] = useState(true);
  const [envoi, setEnvoi] = useState(false);

  const charger = useCallback(async () => {
    try {
      const { data } = await executeQuery(detailSignalementRef({ id }), { fetchPolicy: QueryFetchPolicy.SERVER_ONLY });
      setAnnonce(data.signalement);
    } catch (erreur) {
      Alert.alert('Erreur de chargement', (erreur as Error).message);
    } finally {
      setChargement(false);
    }
  }, [id]);

  useEffect(() => { charger(); }, [charger]);

  async function cloturer() {
    setEnvoi(true);
    try {
      await marquerResolu({ id }); // le serveur vérifie que c'est bien l'auteur
      await charger();
    } catch (erreur) {
      Alert.alert('Échec', (erreur as Error).message);
    } finally {
      setEnvoi(false);
    }
  }

  if (chargement) return <ActivityIndicator style={styles.page} />;
  if (!annonce) return <Text style={styles.page}>Annonce introuvable.</Text>;

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Image style={styles.grandeImage} source={sourceImage(annonce.photo)} />
      <Text style={styles.titre}>{annonce.titre}</Text>
      <Text>{annonce.type === 'PERDU' ? 'Objet perdu' : 'Objet trouvé'} · {annonce.lieu}</Text>
      <Text>{annonce.description}</Text>
      <Text>Contact : {annonce.contact}</Text>
      <Text>Publié par {annonce.auteur.nom}</Text>
      {annonce.resolu && <Text>✅ Résolu</Text>}
      {!annonce.resolu && annonce.auteur.id === auth.currentUser?.uid && (
        <Bouton texte="Marquer comme résolu" onPress={cloturer} inactif={envoi} />
      )}
    </ScrollView>
  );
}
