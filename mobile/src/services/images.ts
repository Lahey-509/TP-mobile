import * as ImagePicker from 'expo-image-picker';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';

// Redimensionne une image et la renvoie en texte base64
async function enBase64(uri: string, largeur: number): Promise<string> {
  const image = await ImageManipulator.manipulate(uri).resize({ width: largeur }).renderAsync();
  const resultat = await image.saveAsync({ base64: true, compress: 0.6, format: SaveFormat.JPEG });
  return resultat.base64!;
}

// Prend une photo (appareil) ou en choisit une (galerie)
export async function choisirPhoto(source: 'galerie' | 'appareil') {
  if (source === 'appareil') {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) return null;
  }
  const choix = source === 'appareil'
    ? await ImagePicker.launchCameraAsync({ mediaTypes: ['images'] })
    : await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'] });
  if (choix.canceled) return null; // l'utilisateur a annulé

  const uri = choix.assets[0].uri;
  return { photo: await enBase64(uri, 800), miniature: await enBase64(uri, 150) };
}

// Transforme le texte base64 en source affichable par <Image>
export const sourceImage = (base64: string) => ({ uri: `data:image/jpeg;base64,${base64}` });
