import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: '#0d0d0d' },
          headerStyle: { backgroundColor: '#121212' },
          headerTintColor: '#f5efe6',
          headerTitleStyle: { fontWeight: '800' },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="welcome" options={{ headerShown: false }} />
        <Stack.Screen name="list-hero" options={{ title: 'Heroes Dota 2' }} />
        <Stack.Screen name="[id]" options={{ title: 'Detalle del heroe' }} />
      </Stack>
    </SafeAreaProvider>
  );
}
