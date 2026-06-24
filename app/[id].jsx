import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { EmptyState } from '../components/EmptyState';
import { StatPill } from '../components/StatPill';
import { formatNumber, getHeroById } from '../lib/opendota';

function StatBox({ icon, label, value }) {
  return (
    <View style={styles.statBox}>
      <MaterialCommunityIcons name={icon} size={20} color="#c89b3c" />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function HeroDetailScreen() {
  const { id } = useLocalSearchParams();
  const [hero, setHero] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadHero() {
      try {
        setLoading(true);
        const heroId = Array.isArray(id) ? id[0] : id;
        const data = await getHeroById(heroId);

        if (active) {
          setHero(data);
          setError(data ? null : 'No encontramos ese heroe en OpenDota.');
        }
      } catch (loadError) {
        if (active) setError(loadError.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    if (id) loadHero();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <EmptyState loading title="Cargando detalle" message="Leyendo estadisticas del heroe." />
      </View>
    );
  }

  if (error || !hero) {
    return (
      <View style={styles.centerContainer}>
        <EmptyState title="Sin detalle" message={error} />
      </View>
    );
  }

  const damage = `${hero.baseAttackMin}-${hero.baseAttackMax}`;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Image source={{ uri: hero.image }} style={styles.heroImage} />

      <View style={styles.header}>
        <Text style={styles.name}>{hero.localizedName}</Text>
        <View style={styles.pills}>
          <StatPill
            color={hero.primaryAttrColor}
            icon="sparkles-outline"
            label={hero.primaryAttrLabel}
          />
          <StatPill muted icon="radio-button-on-outline" label={hero.attackType} />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Roles</Text>
        <View style={styles.pills}>
          {hero.roles.map((role) => (
            <StatPill key={role} muted label={role} />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Partidas publicas</Text>
        <View style={styles.grid}>
          <StatBox icon="chart-line" label="Win rate" value={`${hero.winRate}%`} />
          <StatBox icon="account-group" label="Picks" value={formatNumber(hero.pubPicks)} />
          <StatBox icon="trophy-outline" label="Wins" value={formatNumber(hero.pubWins)} />
          <StatBox icon="shield-alert-outline" label="Pro bans" value={formatNumber(hero.proBans)} />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Estadisticas base</Text>
        <View style={styles.grid}>
          <StatBox icon="heart-pulse" label="Vida" value={hero.baseHealth} />
          <StatBox icon="water" label="Mana" value={hero.baseMana} />
          <StatBox icon="sword-cross" label="Dano" value={damage} />
          <StatBox icon="shield" label="Armadura" value={hero.baseArmor} />
          <StatBox icon="run-fast" label="Velocidad" value={hero.moveSpeed} />
          <StatBox icon="target" label="Rango" value={hero.attackRange} />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Atributos</Text>
        <View style={styles.grid}>
          <StatBox icon="arm-flex" label="Fuerza" value={`${hero.baseStrength} +${hero.strengthGain}`} />
          <StatBox icon="lightning-bolt" label="Agilidad" value={`${hero.baseAgility} +${hero.agilityGain}`} />
          <StatBox
            icon="brain"
            label="Inteligencia"
            value={`${hero.baseIntelligence} +${hero.intelligenceGain}`}
          />
          <StatBox icon="star-four-points" label="Ataque/s" value={hero.attackRate} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centerContainer: { backgroundColor: "#0d0d0d", flex: 1, justifyContent: "center" },
  container: { backgroundColor: "#0d0d0d", flex: 1 },
  content: { padding: 16, paddingBottom: 28 },
  heroImage: { backgroundColor: "#171717", borderRadius: 8, height: 190, marginBottom: 18, width: "100%" },
  header: { gap: 12, marginBottom: 22 },
  name: { color: "#f5efe6", fontSize: 32, fontWeight: "900", letterSpacing: 0 },
  pills: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  section: { marginBottom: 22 },
  sectionTitle: { color: "#f5efe6", fontSize: 18, fontWeight: "900", marginBottom: 10 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  statBox: { backgroundColor: "#171717", borderColor: "#2a2a2a", borderRadius: 8, borderWidth: 1, gap: 5, minHeight: 96, padding: 12, width: "47.5%" },
  statValue: { color: "#f5efe6", fontSize: 18, fontWeight: "900" },
  statLabel: { color: "#a9a29a", fontSize: 12, fontWeight: "700" },
});
