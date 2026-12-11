import { colors } from '@/theme';
import { DarkTheme, SplashScreen, Stack, ThemeProvider } from 'expo-router';
import { useFonts } from 'expo-font';
import { BricolageGrotesque_800ExtraBold } from '@expo-google-fonts/bricolage-grotesque/800ExtraBold';
import { BricolageGrotesque_700Bold } from '@expo-google-fonts/bricolage-grotesque/700Bold';
import { Manrope_400Regular } from '@expo-google-fonts/manrope/400Regular';
import { Manrope_500Medium } from '@expo-google-fonts/manrope/500Medium';
import { Manrope_600SemiBold } from '@expo-google-fonts/manrope/600SemiBold';
import { Manrope_700Bold } from '@expo-google-fonts/manrope/700Bold';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { restaurar } from '@/auth/sessao';
import { useSessao } from '@/auth/store';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

const navigationTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: colors.accent,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
  },
};

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    BricolageGrotesque_800ExtraBold,
    BricolageGrotesque_700Bold,
    Manrope_400Regular,
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
  });

  const status = useSessao((s) => s.status);
  const papel = useSessao((s) => s.usuario?.papel);
  const pronto = (fontsLoaded || !!fontError) && status !== 'carregando';

  useEffect(() => {
    restaurar();
  }, []);

  useEffect(() => {
    if (pronto) {
      SplashScreen.hideAsync();
    }
  }, [pronto]);

  if (!pronto) {
    return null;
  }

  const logado = status === 'logado';
  const cliente = logado && papel === 'cliente';
  const equipe = logado && papel !== 'cliente';

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider value={navigationTheme}>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.background },
          }}
        >
          <Stack.Protected guard={cliente}>
            <Stack.Screen name="(cliente)" />
          </Stack.Protected>
          <Stack.Protected guard={equipe}>
            <Stack.Screen name="(equipe)/dia" />
          </Stack.Protected>
          <Stack.Protected guard={!logado}>
            <Stack.Screen name="entrar" />
            <Stack.Screen name="cadastro" />
          </Stack.Protected>
        </Stack>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
