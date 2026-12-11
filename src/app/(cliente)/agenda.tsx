import { ScreenHeader } from '@/components/screen-header';
import { colors, fonts, spacing } from '@/theme';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Agenda() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView style={styles.content}>
        <ScreenHeader title="Agenda" />
        <Text style={styles.text}>Seus próximos horários aparecem aqui em breve</Text>
      </ScrollView>
    </SafeAreaView>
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
  text: {
    paddingHorizontal: spacing.xl,
    fontFamily: fonts.regular,
    fontSize: 15,
    color: colors.textSecondary,
  },
});
