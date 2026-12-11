import { useBarbearia } from '@/api/barbearia';
import { sair } from '@/auth/sessao';
import { useSessao } from '@/auth/store';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors, fonts, radius, spacing, touchMin } from '@/theme';

type Props = {
  title: string;
};

export function ScreenHeader({ title }: Props) {
  const barbearia = useBarbearia();
  const usuario = useSessao((s) => s.usuario);

  const abrirPerfil = () => {
    Alert.alert(usuario?.nome ?? 'Conta', usuario?.email, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: () => sair() },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.texts}>
        <Text style={styles.eyebrow} numberOfLines={1}>
          {barbearia.data?.nome ?? ' '}
        </Text>
        <Text style={styles.title}>{title}</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Perfil"
        onPress={abrirPerfil}
        style={({ pressed }) => [styles.profile, pressed && styles.pressed]}
      >
        <Feather name="user" size={20} color={colors.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  texts: {
    flex: 1,
    gap: 2,
  },
  eyebrow: {
    fontFamily: fonts.medium,
    fontSize: 13,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.textSecondary,
  },
  title: {
    fontFamily: fonts.title,
    fontSize: 30,
    letterSpacing: -0.6,
    color: colors.text,
  },
  profile: {
    width: touchMin,
    height: touchMin,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
  },
  pressed: {
    opacity: 0.7,
  },
});
