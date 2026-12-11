import { colors, fonts } from '@/theme';
import { NativeTabs } from 'expo-router/native-tabs';

export default function ClienteLayout() {
  return (
    <NativeTabs
      backgroundColor={colors.background}
      tintColor={colors.accent}
      iconColor={colors.textSecondary}
      indicatorColor={colors.surfaceRaised}
      labelStyle={{ fontFamily: fonts.semiBold, color: colors.textSecondary }}
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Agendar</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="calendar" md="calendar_month" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="agenda">
        <NativeTabs.Trigger.Label>Agenda</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="clock" md="schedule" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
