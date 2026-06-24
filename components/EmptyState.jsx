import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export function EmptyState({ title, message, loading = false, icon = 'alert-circle-outline' }) {
  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator color="#c89b3c" size="large" />
      ) : (
        <Ionicons name={icon} size={36} color="#c89b3c" />
      )}
      <Text style={styles.title}>{title}</Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", gap: 10, justifyContent: "center", minHeight: 220, padding: 24 },
  title: { color: "#f5efe6", fontSize: 18, fontWeight: "800", textAlign: "center" },
  message: { color: "#a9a29a", fontSize: 14, lineHeight: 20, textAlign: "center" },
});
