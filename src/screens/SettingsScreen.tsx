// src/screens/SettingsScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, Radii } from '../theme';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import AppButton from '../components/AppButton';

const TIPS = [
  {
    title: 'Location — Allow all the time',
    body: 'So RunX keeps tracking when you switch apps or lock your phone during a run.',
  },
  {
    title: 'Battery — Unrestricted',
    body: 'Disable battery optimization for RunX on Android so GPS does not stop in the background.',
  },
  {
    title: 'Notifications',
    body: 'Keep notifications on. You will see a small banner while your run is tracking in the background.',
  },
];

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();

  const openAppSettings = () => {
    Linking.openSettings();
  };

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={{ paddingBottom: insets.bottom + Spacing.xl }}
    >
      <ScreenHeader
        badge="PREFERENCES"
        title="Settings"
        subtitle="Tracking tips and app info. Edit your daily goal on the Home screen."
        showMenu={false}
        showBack
      />

      <View style={styles.section}>
        <Card style={styles.tipsCard}>
          <Text style={styles.sectionLabel}>For reliable GPS tracking</Text>
          {TIPS.map((tip, i) => (
            <View key={tip.title} style={[styles.tipRow, i < TIPS.length - 1 && styles.tipBorder]}>
              <Text style={styles.tipTitle}>{tip.title}</Text>
              <Text style={styles.tipBody}>{tip.body}</Text>
            </View>
          ))}
          <AppButton
            label="Open Phone Settings"
            onPress={openAppSettings}
            variant="secondary"
            style={{ marginTop: Spacing.md }}
          />
        </Card>
      </View>

      <View style={styles.section}>
        <Card>
          <Text style={styles.sectionLabel}>Your data</Text>
          <Text style={styles.bodyText}>
            Runs, missions, and achievements are stored only on this device. Nothing is uploaded
            to a server.
          </Text>
        </Card>
      </View>

      <View style={styles.section}>
        <Card>
          <Text style={styles.sectionLabel}>App</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoKey}>Name</Text>
            <Text style={styles.infoVal}>RunX</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoKey}>Version</Text>
            <Text style={styles.infoVal}>1.4.4</Text>
          </View>
          <View style={[styles.infoRow, styles.infoRowLast]}>
            <Text style={styles.infoKey}>Daily goal</Text>
            <Text style={styles.infoVal}>Edit on Home → Daily Goal</Text>
          </View>
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  section: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.md },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
    letterSpacing: 0.3,
  },
  tipsCard: { borderColor: Colors.accent, borderWidth: 1 },
  tipRow: { paddingVertical: Spacing.sm },
  tipBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    marginBottom: Spacing.xs,
  },
  tipTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.accentDark,
    marginBottom: 4,
  },
  tipBody: { fontSize: 14, color: Colors.textSecondary, lineHeight: 20 },
  bodyText: { fontSize: 15, color: Colors.textSecondary, lineHeight: 22 },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: Spacing.md,
  },
  infoRowLast: { borderBottomWidth: 0 },
  infoKey: { fontSize: 14, color: Colors.muted, fontWeight: '600' },
  infoVal: {
    fontSize: 14,
    color: Colors.text,
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
  },
});
