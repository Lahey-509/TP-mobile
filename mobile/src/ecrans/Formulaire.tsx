import { useState } from 'react';
import { Alert, Image, ScrollView, TextInput } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { creerSignalement, enregistrerUtilisateur } from '../generated';
import { auth } from '../firebaseConfig';
import { choisirPhoto, sourceImage } from '../services/images';
import type { Routes } from '../navigation';
import { Bouton } from '../Bouton';
import { styles } from '../styles';

export function Formulaire({ navigation }: NativeStackScreenProps<Routes, 'Formulaire'>) {
  const [type, setType] = useState<'PERDU' | 'TROUVE'>('PERDU');
  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');
  const [lieu, setLieu] = useState('');
  const [contact, setContact] = useState('');
  const [image, setImage] = useState<{ photo: string; miniature: string } | null>(null);
  const [envoi, setEnvoi] = useState(false);

  async function ajouterPhoto(source: 'galerie' | 'appareil') {
    try {
      const resultat = await choisirPhoto(source);
      if (resultat) setImage(resultat);
    } catch (erreur) {
      Alert.alert('Photo impossible', (erreur as Error).message);
    }
  }

  async function publier() {
    const textes = [titre, description, lieu, contact].map((t) => t.trim());
    if (textes.some((t) => !t) || !image) {
      Alert.alert('Champs manquants', 'Remplissez tous les champs et ajoutez une photo.');
      return;
    }
    setEnvoi(true);
    try {
      const user = auth.currentUser!;
      // L'auteur doit exister dans la table Utilisateur avant l'annonce
      await enregistrerUtilisateur({ nom: user.displayName ?? user.email ?? 'Anonyme' });
      await creerSignalement({
        type, titre: textes[0], description: textes[1], lieu: textes[2], contact: textes[3], ...image,
      });
      navigation.goBack();
    } catch (erreur) {
      Alert.alert('Échec de la publication', (erreur as Error).message);
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
      <Bouton texte={`Type : ${type === 'PERDU' ? 'Perdu' : 'Trouvé'} (toucher pour changer)`}
        onPress={() => setType(type === 'PERDU' ? 'TROUVE' : 'PERDU')} />
      <TextInput style={styles.champ} placeholder="Titre" value={titre} onChangeText={setTitre} />
      <TextInput style={styles.champ} placeholder="Description" value={description}
        onChangeText={setDescription} multiline />
      <TextInput style={styles.champ} placeholder="Lieu" value={lieu} onChangeText={setLieu} />
      <TextInput style={styles.champ} placeholder="Contact" value={contact} onChangeText={setContact} />
      <Bouton texte="Choisir dans la galerie" onPress={() => ajouterPhoto('galerie')} />
      <Bouton texte="Prendre une photo" onPress={() => ajouterPhoto('appareil')} />
      {image && <Image style={styles.grandeImage} source={sourceImage(image.photo)} />}
      <Bouton texte={envoi ? 'Envoi…' : 'Publier'} onPress={publier} inactif={envoi} />
    </ScrollView>
  );
}
