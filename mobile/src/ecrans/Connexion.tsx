import { useState } from 'react';
import { Alert, ScrollView, Text, TextInput } from 'react-native';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import { Bouton } from '../Bouton';
import { styles } from '../styles';

// Écran unique pour la connexion et l'inscription
export function Connexion() {
  const [inscription, setInscription] = useState(false);
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [chargement, setChargement] = useState(false);

  async function valider() {
    if (!email.trim() || !motDePasse || (inscription && !nom.trim())) {
      Alert.alert('Champs manquants', 'Remplissez tous les champs.');
      return;
    }
    setChargement(true);
    try {
      if (inscription) {
        const { user } = await createUserWithEmailAndPassword(auth, email.trim(), motDePasse);
        await updateProfile(user, { displayName: nom.trim() });
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), motDePasse);
      }
      // La navigation change toute seule (voir App.tsx)
    } catch (erreur) {
      Alert.alert('Échec', (erreur as Error).message);
    } finally {
      setChargement(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
      <Text style={styles.titre}>{inscription ? 'Créer un compte' : 'Se connecter'}</Text>
      {inscription && <TextInput style={styles.champ} placeholder="Nom" value={nom} onChangeText={setNom} />}
      <TextInput style={styles.champ} placeholder="E-mail" value={email} onChangeText={setEmail}
        autoCapitalize="none" keyboardType="email-address" />
      <TextInput style={styles.champ} placeholder="Mot de passe (6 caractères min.)" value={motDePasse}
        onChangeText={setMotDePasse} secureTextEntry />
      <Bouton texte="Valider" onPress={valider} inactif={chargement} />
      <Text style={styles.lien} onPress={() => setInscription(!inscription)}>
        {inscription ? "J'ai déjà un compte" : 'Créer un compte'}
      </Text>
    </ScrollView>
  );
}
