import { sair } from '@/auth/sessao';
import { useSessao } from '@/auth/store';
import { Button } from '@/components/button';
import { colors, fonts, spacing } from '@/theme';
import { useMutation } from '@tanstack/react-query';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Home() {
  const usuario = useSessao((s) => s.usuario);
  const saida = useMutation({ mutationFn: sair });
  const primeiroNome = usuario?.nome.split(' ')[0];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Olá, {primeiroNome}</Text>
        <Text style={styles.subtitle}>Você entrou como {usuario?.papel}</Text>
      </View>
      <Button
        title="Sair"
        variant="ghost"
        loading={saida.isPending}
        onPress={() => saida.mutate()}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    padding: spacing.xl,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing.sm,
  },
  title: {
    fontFamily: fonts.title,
    fontSize: 40,
    color: colors.text,
  },
  subtitle: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.textSecondary,
  },
});
