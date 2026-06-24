import { useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { EmptyState } from '../components/EmptyState';
import { HeroCard } from '../components/HeroCard';
import { HERO_ATTRIBUTES, getHeroStats } from '../lib/opendota';

export default function HeroListScreen() {
  const [heroes, setHeroes] = useState([]);
  const [query, setQuery] = useState('');
  const [selectedAttr, setSelectedAttr] = useState('any');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadHeroes() {
      try {
        setLoading(true);
        const data = await getHeroStats();
        if (active) {
          setHeroes(data);
          setError(null);
        }
      } catch (loadError) {
        if (active) setError(loadError.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadHeroes();

    return () => {
      active = false;
    };
  }, []);

  const filteredHeroes = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return heroes.filter((hero) => {
      const matchesQuery = hero.localizedName.toLowerCase().includes(normalizedQuery);
      const matchesAttr = selectedAttr === 'any' || hero.primaryAttr === selectedAttr;
      return matchesQuery && matchesAttr;
    });
  }, [heroes, query, selectedAttr]);

  return (
    <SafeAreaView edges={['left', 'right', 'bottom']} style={styles.container}>
    
      <View style={styles.searchBox}>
        <Ionicons name="search" size={19} color="#8b8378" />
        <TextInput
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={setQuery}
          placeholder="Buscar heroe"
          placeholderTextColor="#8b8378"
          style={styles.searchInput}
          value={query}
        />
      </View>

      <View style={styles.filtersRow}>
        <View style={styles.filters}>
          {HERO_ATTRIBUTES.map((attr) => {
            const selected = selectedAttr === attr.value;

            return (
              <Pressable
                key={attr.value}
                onPress={() => setSelectedAttr(attr.value)}
                style={[styles.filterButton, selected && styles.filterButtonSelected]}
              >
                <Text style={[styles.filterText, selected && styles.filterTextSelected]}>
                  {attr.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.counter}>{filteredHeroes.length} resultados</Text>
      </View>

      {loading ? (
        <EmptyState loading title="Cargando heroes" message="Leyendo estadisticas de OpenDota." />
      ) : error ? (
        <EmptyState title="No se pudo cargar" message={error} />
      ) : (
        <FlatList
          contentContainerStyle={styles.listContent}
          data={filteredHeroes}
          keyExtractor={(hero) => String(hero.id)}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={
            <EmptyState
              icon="search-outline"
              title="Sin resultados"
              message="Prueba con otro nombre o atributo principal."
            />
          }
          renderItem={({ item }) => <HeroCard hero={item} />}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#0d0d0d", flex: 1, paddingHorizontal: 20 },
  counter: { color: "#8b8378", fontSize: 13, fontWeight: "700", marginLeft: 10 },
  searchBox: { alignItems: "center", backgroundColor: "#171717", borderColor: "#2a2a2a", borderRadius: 8, borderWidth: 1, flexDirection: "row", gap: 10, marginTop: 16, minHeight: 46, paddingHorizontal: 12 },
  searchInput: { color: "#f5efe6", flex: 1, fontSize: 15, minHeight: 46, outlineStyle: "none" },
  filtersRow: { alignItems: "center", flexDirection: "row", justifyContent: "space-between", paddingVertical: 14 },
  filters: { flex: 1, flexDirection: "row", flexWrap: "wrap", gap: 8 },
  filterButton: { backgroundColor: "#171717", borderColor: "#2a2a2a", borderRadius: 8, borderWidth: 1, minHeight: 36, paddingHorizontal: 12, paddingVertical: 8 },
  filterButtonSelected: { backgroundColor: "#c89b3c", borderColor: "#c89b3c" },
  filterText: { color: "#d8d1c8", fontSize: 13, fontWeight: "800" },
  filterTextSelected: { color: "#111111" },
  listContent: { paddingBottom: 24 },
  separator: { height: 10 },
});
