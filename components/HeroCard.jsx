import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export function HeroCard({ hero }) {
  const router = useRouter();
  const isMelee = hero.attackType === 'Melee';

  return (
    <Pressable
      onPress={() => router.push({ pathname: '/[id]', params: { id: hero.id } })}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Image source={{ uri: hero.image }} style={styles.image} resizeMode="contain" />

      <Text style={styles.name}>{hero.localizedName}</Text>

      <View style={styles.metaRow}>
        <View style={[styles.attrDot, { backgroundColor: hero.primaryAttrColor }]} />
        <Text style={styles.attribute}>{hero.primaryAttrLabel}</Text>
      </View>

      <View style={styles.metaRow}>
        <MaterialCommunityIcons
          name={isMelee ? 'sword-cross' : 'bow-arrow'}
          size={16}
          color="#a9a29a"
        />
        <Text style={styles.attackType}>{isMelee ? 'Melee' : 'Ranged'}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: "100%", alignSelf: "stretch", alignItems: "center", justifyContent: "center", paddingTop: 25, paddingBottom: 25 },
  pressed: { opacity: 0.72 },
  image: { width: 230, height: 130, marginBottom: 12 },
  name: { fontSize: 20, color: "#ffffff", fontWeight: "800", marginBottom: 10, textAlign: "center" },
  metaRow: { alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 8, marginTop: 4 },
  attrDot: { borderRadius: 7, height: 13, width: 13 },
  attribute: { fontSize: 16, color: "#ffffff" },
  attackType: { fontSize: 15, color: "#ffffff" },
});
