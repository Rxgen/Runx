// src/screens/JourneyScreen.tsx
import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRunStore, defaultPersonalGoal, PersonalGoal } from '../store/runStore';
import {
  getMissionProgressKm,
  getMissionProgressPercent,
  getActiveMission,
} from '../utils/mission';
import { buildMissionMilestones, getMissionStatus } from '../utils/milestones';
import { Colors, Spacing, Radii } from '../theme';
import MissionPath from '../components/MissionPath';
import MissionCard from '../components/MissionCard';
import AppButton from '../components/AppButton';
import Card from '../components/Card';

export default function JourneyScreen() {
  const insets = useSafeAreaInsets();
  const { history, missions, activeMissionId, startMission } = useRunStore();
  const activeMission = getActiveMission(missions, activeMissionId);

  const [showForm, setShowForm] = useState(!activeMission);
  const [form, setForm] = useState<PersonalGoal>(
    activeMission ?? defaultPersonalGoal
  );

  useEffect(() => {
    if (activeMission) {
      setForm(activeMission);
      setShowForm(false);
    }
  }, [activeMission?.id]);

  const progressKm = useMemo(
    () => (activeMission ? getMissionProgressKm(history, activeMission) : 0),
    [history, activeMission]
  );
  const targetKm = activeMission?.targetDistanceKm ?? form.targetDistanceKm;
  const progress = activeMission
    ? getMissionProgressPercent(history, activeMission)
    : 0;
  const milestones = useMemo(
    () => buildMissionMilestones(targetKm, progressKm),
    [targetKm, progressKm]
  );
  const status = getMissionStatus(progress);

  const pastMissions = useMemo(
    () =>
      [...missions]
        .filter((m) => m.id !== activeMissionId)
        .sort((a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime()),
    [missions, activeMissionId]
  );

  const handleSave = () => {
    if (!form.title.trim()) {
      Alert.alert('Mission name needed', 'Give your mission a title.');
      return;
    }
    if (form.targetDistanceKm <= 0) {
      Alert.alert('Set a target', 'Enter how many km you want to complete.');
      return;
    }
    startMission({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      why: form.why.trim(),
    });
    setShowForm(false);
    Alert.alert('Mission started', 'Every run counts toward your mission. Check History → Missions.');
  };

  const update = (key: keyof PersonalGoal, value: string | number) =>
    setForm((f) => ({ ...f, [key]: value }));

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={{ paddingBottom: insets.bottom + 90 }}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.badge}>MAN ON A MISSION</Text>
        <Text style={styles.title}>Your Journey</Text>
        <Text style={styles.subtitle}>
          Track where you started, how far you have come, and what is left.
        </Text>
      </View>

      {activeMission && !showForm ? (
        <>
          <View style={styles.section}>
            <Card style={styles.missionCard}>
              <Text style={styles.status}>{status.toUpperCase()}</Text>
              <Text style={styles.missionTitle}>{activeMission.title}</Text>

              {activeMission.why ? (
                <View style={styles.whyBox}>
                  <Text style={styles.whyLabel}>My why</Text>
                  <Text style={styles.whyText}>"{activeMission.why}"</Text>
                </View>
              ) : null}

              {activeMission.description ? (
                <Text style={styles.missionDesc}>{activeMission.description}</Text>
              ) : null}

              <MissionPath
                milestones={milestones}
                currentKm={progressKm}
                targetKm={activeMission.targetDistanceKm}
                progress={progress}
              />
            </Card>
          </View>

          <View style={styles.section}>
            <AppButton label="Edit Mission" onPress={() => setShowForm(true)} variant="outline" />
          </View>
        </>
      ) : (
        <View style={styles.section}>
          <Card>
            <Text style={styles.formHeading}>
              {activeMission ? 'Update mission' : 'Define your mission'}
            </Text>
            <Text style={styles.formHint}>
              Your mission progress is saved. View all missions in History → Missions.
            </Text>

            <Text style={styles.formLabel}>Mission name</Text>
            <TextInput
              style={styles.input}
              value={form.title}
              onChangeText={(v) => update('title', v)}
              placeholder="e.g. Run 50 km this month"
              placeholderTextColor={Colors.muted}
            />

            <Text style={styles.formLabel}>What does success look like?</Text>
            <TextInput
              style={[styles.input, styles.multiline]}
              value={form.description}
              onChangeText={(v) => update('description', v)}
              placeholder="Describe your goal..."
              placeholderTextColor={Colors.muted}
              multiline
            />

            <Text style={styles.formLabel}>Why does this matter to me?</Text>
            <TextInput
              style={[styles.input, styles.multiline]}
              value={form.why}
              onChangeText={(v) => update('why', v)}
              placeholder="Your motivation..."
              placeholderTextColor={Colors.muted}
              multiline
            />

            <Text style={styles.formLabel}>Target distance (km)</Text>
            <TextInput
              style={styles.input}
              value={String(form.targetDistanceKm)}
              onChangeText={(v) => {
                const n = parseFloat(v);
                if (!isNaN(n)) update('targetDistanceKm', n);
                else if (v === '') update('targetDistanceKm', 0);
              }}
              keyboardType="decimal-pad"
              placeholderTextColor={Colors.muted}
            />

            <AppButton
              label={activeMission ? 'Save as New Mission' : 'Start Mission'}
              onPress={handleSave}
              style={{ marginTop: Spacing.md }}
            />
            {activeMission ? (
              <AppButton
                label="Cancel"
                onPress={() => setShowForm(false)}
                variant="outline"
                style={{ marginTop: Spacing.sm }}
              />
            ) : null}
          </Card>
        </View>
      )}

      {pastMissions.length > 0 && (
        <>
          <Text style={styles.listTitle}>Mission history</Text>
          <View style={styles.section}>
            {pastMissions.map((m) => (
              <MissionCard
                key={m.id}
                mission={m}
                progressKm={getMissionProgressKm(history, m)}
                progressPct={getMissionProgressPercent(history, m)}
                compact
              />
            ))}
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  header: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.md },
  badge: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.accentDark,
    letterSpacing: 1.5,
    marginBottom: Spacing.xs,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.text,
    fontFamily: 'BarlowCondensed_800ExtraBold',
  },
  subtitle: { fontSize: 14, color: Colors.textSecondary, marginTop: 4, lineHeight: 20 },
  section: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.md },
  listTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textSecondary,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  missionCard: { borderColor: Colors.accent, borderWidth: 1.5 },
  status: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.accentDark,
    letterSpacing: 1,
    marginBottom: Spacing.xs,
  },
  missionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.text,
    fontFamily: 'BarlowCondensed_800ExtraBold',
    marginBottom: Spacing.sm,
  },
  missionDesc: { fontSize: 14, color: Colors.textSecondary, marginBottom: Spacing.sm },
  whyBox: {
    backgroundColor: Colors.accentLight,
    borderRadius: Radii.sm,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: Colors.accent,
  },
  whyLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.accentDark,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  whyText: {
    fontSize: 15,
    color: Colors.text,
    fontStyle: 'italic',
    lineHeight: 22,
  },
  formHeading: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.text,
    fontFamily: 'BarlowCondensed_800ExtraBold',
  },
  formHint: {
    fontSize: 13,
    color: Colors.muted,
    marginTop: Spacing.xs,
    marginBottom: Spacing.md,
    lineHeight: 19,
  },
  formLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
    marginTop: Spacing.sm,
  },
  input: {
    backgroundColor: Colors.bg3,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    fontSize: 15,
    color: Colors.text,
  },
  multiline: { minHeight: 80, textAlignVertical: 'top' },
});
