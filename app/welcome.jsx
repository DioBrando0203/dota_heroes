import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const HERO_BACKGROUND =
  'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/axe.png?';

export default function Welcome() {
  return (
    <ImageBackground source={{ uri: HERO_BACKGROUND }} resizeMode="cover" style={styles.background}>
      <View style={styles.overlay}>
        <SafeAreaView style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.kicker}>OpenDota API</Text>
            <Text style={styles.title}>Heroes Dota 2</Text>
            <Text style={styles.subtitle}>
              Proyecto de react native que muestra lista, filtro por atributo principal y detalle 
              de héroes de Dota 2 de https://docs.opendota.com/ , utilizando 
              https://api.opendota.com/api/heroStats
            </Text>
          </View>

          <Pressable style={styles.button} onPress={() => router.push('/list-hero')}>
            <Ionicons name="game-controller-outline" size={20} color="#111111" />
            <Text style={styles.buttonText}>Ver heroes</Text>
          </Pressable>
        </SafeAreaView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: { backgroundColor: "rgba(7, 7, 7, 0.78)", flex: 1 },
  container: { flex: 1, justifyContent: "space-between", padding: 24 },
  header: { gap: 12, marginTop: 56 },
  kicker: { color: "#c89b3c", fontSize: 13, fontWeight: "800", letterSpacing: 0, textTransform: "uppercase" },
  title: { color: "#f5efe6", fontSize: 42, fontWeight: "900", letterSpacing: 0 },
  subtitle: { color: "#d8d1c8", fontSize: 16, lineHeight: 23, maxWidth: 360 },
  button: { alignItems: "center", alignSelf: "stretch", backgroundColor: "#c89b3c", borderRadius: 8, flexDirection: "row", gap: 10, justifyContent: "center", marginBottom: 20, minHeight: 52, paddingHorizontal: 18 },
  buttonText: { color: "#111111", fontSize: 16, fontWeight: "900" },
});
