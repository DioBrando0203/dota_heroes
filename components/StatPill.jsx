import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export function StatPill({ label, icon, color = '#c89b3c', muted = false }) {
  return (
    <View style={[styles.pill, muted && styles.mutedPill]}>
      {icon ? <Ionicons name={icon} size={14} color={color} /> : null}
      <Text style={[styles.label, muted && styles.mutedLabel]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: { alignItems: "center", alignSelf: "flex-start", backgroundColor: "#241f1c", borderColor: "#3b342d", borderRadius: 8, borderWidth: 1, flexDirection: "row", gap: 6, paddingHorizontal: 10, paddingVertical: 6 },
  mutedPill: { backgroundColor: "#171717", borderColor: "#2a2a2a" },
  label: { color: "#f5efe6", fontSize: 12, fontWeight: "700" },
  mutedLabel: { color: "#d8d1c8", fontWeight: "600" },
});
