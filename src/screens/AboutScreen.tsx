import React from 'react';
import { ScrollView, Text, StyleSheet, View, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRunStore } from '../store/runStore';
import { Colors, Spacing } from '../theme';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import AppButton from '../components/AppButton';

export default function AboutScreen() {
  const insets = useSafeAreaInsets();
  const { history, deleteRun } = useRunStore();

  const clearAllRunData = () => {
    Alert.alert(
      'Delete all run data?',
      'This permanently removes every saved run from History. Missions and achievements stay.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Continue',
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'Final warning',
              `You are about to delete ${history.length} run${history.length === 1 ? '' : 's'}. This cannot be undone.`,
              [
                { text: 'Keep my data', style: 'cancel' },
                {
                  text: 'Delete all runs',
                  style: 'destructive',
                  onPress: () => {
                    history.forEach((r) => deleteRun(r.id));
                    Alert.alert('Done', 'All run history has been cleared.');
                  },
                },
              ]
            );
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={{ paddingBottom: insets.bottom + Spacing.xxl }}
    >
      <ScreenHeader
        badge="ABOUT RUNX"
        title="About Us"
        subtitle="Built for runners who show up — one km at a time."
        showMenu={false}
        showBack
      />

      <Text style={styles.body}>
        RunX is a simple running tracker built to help you stay active and reach your goals.
        {'\n\n'}
        Track your runs with GPS, set daily and personal distance targets, and watch your
        progress grow over time.
        {'\n\n'}
        Version 1.4.4
      </Text>

      <View style={styles.section}>
        <Text style={styles.dangerTitle}>Danger Zone</Text>
        <Card style={styles.dangerCard}>
          <Text style={styles.dangerHeading}>Clear all run data</Text>
          <Text style={styles.dangerBody}>
            Removes every saved run from History. Missions and achievements are kept.
            Requires two confirmations.
          </Text>
          <AppButton
            label="Delete All Runs"
            onPress={clearAllRunData}
            variant="outline"
            style={styles.dangerBtn}
          />
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  body: {
    fontSize: 16,
    lineHeight: 26,
    color: Colors.textSecondary,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  section: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.md },
  dangerTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.danger,
    marginBottom: Spacing.sm,
    letterSpacing: 0.3,
  },
  dangerCard: {
    borderColor: Colors.danger,
    borderWidth: 1,
    backgroundColor: '#FFF5F5',
  },
  dangerHeading: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.danger,
    marginBottom: Spacing.xs,
  },
  dangerBody: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: Spacing.md,
  },
  dangerBtn: { borderColor: Colors.danger },
});
