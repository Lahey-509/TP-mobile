import { Pressable, Text } from 'react-native';
import { styles } from './styles';

type Props = { texte: string; onPress: () => void; inactif?: boolean };

// Bouton réutilisable ; "inactif" bloque les doubles clics
export function Bouton({ texte, onPress, inactif }: Props) {
  return (
    <Pressable style={[styles.bouton, inactif && styles.inactif]} onPress={onPress} disabled={inactif}>
      <Text style={styles.boutonTexte}>{texte}</Text>
    </Pressable>
  );
}
