import * as Notifications from 'expo-notifications';

// Affiche aussi la notification quand l'application est ouverte
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function activerNotifications() {
  try {
    // Android : créer le canal AVANT de demander la permission
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.HIGH,
    });
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') return; // refus de l'utilisateur

    // Jeton FCM de l'appareil, utile pour un message de test
    const jeton = await Notifications.getDevicePushTokenAsync();
    console.log('Jeton FCM :', jeton.data);
  } catch (erreur) {
    // Normal dans Expo Go : les notifications distantes exigent l'APK
    console.log('Notifications indisponibles :', erreur);
  }
}
