import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack
        screenOptions={{
          headerShown: false,

          // ✅ GLOBAL GEÇİŞ ANİMASYONU
          animation: 'fade', // 🔥 bunu istersen değiştirirsin

          // ✅ Geçişin hızını da ayarlayabiliriz
          animationDuration: 300,
        }}
      >
        {/* ✅ TAB BAR ALANI */}
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />

        {/* ✅ MODAL SAYFA (ÖZEL ANİMASYONLU) */}
        <Stack.Screen
          name="modal"
          options={{
            presentation: 'modal',
            title: 'Modal',
            animation: 'fade', // modal için özel animasyon
          }}
        />
      </Stack>

      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
