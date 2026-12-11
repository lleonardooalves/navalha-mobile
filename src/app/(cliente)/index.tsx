import { useBarbearia } from '@/api/barbearia';
import { mensagemDeErro } from '@/api/client';
import { Schema } from '@/api/types';
import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { ScreenHeader } from '@/components/screen-header';
import { colors, fonts, radius, spacing } from '@/theme';
import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Servico = Schema<'ServicoDto'>;

export default function Agendar() {
  const barbearia = useBarbearia();
  const [servicoId, setServicoid] = useState<string>();
  const [barbeiroId, setBarbeiroId] = useState<string>();

  const servicos = barbearia.data?.servicos ?? [];
  const barbeiros = barbearia.data?.barbeiros ?? [];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="Agendar Horário" />
        {barbearia.isPending ? (
          <ActivityIndicator color={colors.accent} style={styles.loading} />
        ) : barbearia.error ? (
          <View style={styles.erro}>
            <Text style={styles.erroTexto}>{mensagemDeErro(barbearia.error)}</Text>
            <Button title="Tentar de novo" variant="ghost" onPress={() => barbearia.refetch()} />
          </View>
        ) : (
          <>
            <View style={styles.section}>
              <Text style={styles.sectionLabel}>Serviço</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.row}
              >
                {servicos.map((servico) => (
                  <ServicoCard
                    key={servico.id}
                    servico={servico}
                    selected={servico.id === servicoId}
                    onPress={() => setServicoid(servico.id)}
                  />
                ))}
              </ScrollView>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionLabel}>Profissional</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.row}
              >
                <Chip
                  label="Qualquer"
                  selected={barbeiroId === undefined}
                  onPress={() => setBarbeiroId(undefined)}
                />
                {barbeiros.map((barbeiro) => (
                  <Chip
                    key={barbeiro.id}
                    label={barbeiro.nomeExibicao}
                    selected={barbeiro.id === barbeiroId}
                    onPress={() => setBarbeiroId(barbeiro.id)}
                  />
                ))}
              </ScrollView>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

type ServicoCardProps = {
  servico: Servico;
  selected: boolean;
  onPress: () => void;
};

function ServicoCard({ servico, selected, onPress }: ServicoCardProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.card, selected && styles.cardSelected]}
    >
      <Text style={styles.cardNome} numberOfLines={2}>
        {servico.nome}
      </Text>
      <Text style={styles.cardDuracao}>{servico.duracaoMin} min</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    gap: spacing.xl,
    paddingVertical: spacing.xl,
  },
  loading: {
    marginTop: spacing.xxl,
  },
  erro: {
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
  },
  erroTexto: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.warning,
    textAlign: 'center',
  },
  section: {
    gap: spacing.md,
  },
  sectionLabel: {
    paddingHorizontal: spacing.xl,
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.textSecondary,
  },
  // as listas rolam de lado e encostam na borda da tela, mas começam alinhadas ao conteúdo
  row: {
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
  },
  card: {
    width: 120,
    minHeight: 76,
    justifyContent: 'space-between',
    gap: spacing.sm,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  cardSelected: {
    borderColor: colors.accent,
    backgroundColor: colors.surfaceRaised,
  },
  cardNome: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.text,
  },
  cardDuracao: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.textSecondary,
  },
});
