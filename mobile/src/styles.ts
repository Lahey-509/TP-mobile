import { StyleSheet } from 'react-native';

// Styles partagés par tous les écrans
export const styles = StyleSheet.create({
  page: { padding: 16, gap: 12 },
  champ: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, backgroundColor: '#fff' },
  bouton: { backgroundColor: '#1d4ed8', borderRadius: 8, padding: 14, alignItems: 'center' },
  boutonTexte: { color: '#fff', fontWeight: 'bold' },
  inactif: { opacity: 0.5 },
  lien: { color: '#1d4ed8', textAlign: 'center', padding: 8 },
  titre: { fontSize: 20, fontWeight: 'bold' },
  carte: { flexDirection: 'row', gap: 12, padding: 12, backgroundColor: '#fff', borderRadius: 8 },
  vignette: { width: 70, height: 70, borderRadius: 6 },
  grandeImage: { width: '100%', aspectRatio: 4 / 3, borderRadius: 8 },
});
