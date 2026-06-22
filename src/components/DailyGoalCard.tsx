import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from './Card';
import AppButton from './AppButton';
import { Colors, Spacing, Radii, Fonts } from '../theme';

interface Props {
  targetKm: number;
  completedKm: number;
  onSaveTarget?: (km: number) => void;
}

export default function DailyGoalCard({
  targetKm,
  completedKm,
  onSaveTarget,
}: Props) {
  const [editing, setEditing] = useState(false);
  const [goalInput, setGoalInput] = useState(String(targetKm));

  const remaining = Math.max(0, targetKm - completedKm);
  const progress = targetKm > 0 ? (completedKm / targetKm) * 100 : 0;
  const done = completedKm >= targetKm;

  const startEdit = () => {
    setGoalInput(String(targetKm));
    setEditing(true);
  };

  const saveGoal = () => {
    const km = parseFloat(goalInput);
    if (isNaN(km) || km <= 0) {
      Alert.alert('Invalid', 'Enter a valid distance in km.');
      return;
    }
    onSaveTarget?.(km);
    setEditing(false);
  };

  if (editing) {
    return (
      <Card style={styles.outer}>
        <Text style={styles.sectionTitle}>Daily Goal</Text>
        <TextInput
          style={styles.input}
          value={goalInput}
          onChangeText={setGoalInput}
          keyboardType="decimal-pad"
          placeholderTextColor={Colors.muted}
          autoFocus
        />
        <View style={styles.editRow}>
          <AppButton label="Save" onPress={saveGoal} style={{ flex: 1 }} />
          <AppButton
            label="Cancel"
            onPress={() => setEditing(false)}
            variant="outline"
            style={{ flex: 1 }}
          />
        </View>
      </Card>
    );
  }

  return (
    <View style={styles.outer}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Ionicons name="locate-outline" size={20} color={Colors.accent} />
          <Text style={styles.sectionTitle}>Daily Goal</Text>
        </View>
        {onSaveTarget ? (
          <TouchableOpacity style={styles.editBtn} onPress={startEdit}>
            <Text style={styles.editBtnText}>Edit Target</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      <View style={styles.tiles}>
        <View style={[styles.tile, styles.tilePrimary]}>
          <View style={styles.ring}>
            <Ionicons name="footsteps" size={22} color={Colors.white} />
          </View>
          <Text style={styles.tileValLight}>{completedKm.toFixed(1)}</Text>
          <Text style={styles.tileUnitLight}>km done</Text>
        </View>

        <View style={styles.tile}>
          <Ionicons name="navigate-circle-outline" size={26} color={Colors.accent} />
          <Text style={styles.tileVal}>{remaining.toFixed(1)}</Text>
          <Text style={styles.tileUnit}>{done ? 'goal hit!' : 'km left'}</Text>
        </View>

        <View style={styles.tile}>
          <Ionicons name="trophy-outline" size={26} color={Colors.gold} />
          <Text style={styles.tileVal}>{targetKm.toFixed(1)}</Text>
          <Text style={styles.tileUnit}>km target</Text>
        </View>
      </View>

      <Card style={styles.progressCard} elevated>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${Math.min(100, progress)}%` }]} />
        </View>
        <View style={styles.progressMeta}>
          <Text style={styles.progressPct}>{Math.round(progress)}% of daily goal completed</Text>
          <Text style={styles.progressGoal}>Goal: {targetKm.toFixed(1)} km</Text>
        </View>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.text,
  },
  editBtn: {
    borderWidth: 1.5,
    borderColor: Colors.accent,
    borderRadius: Radii.full,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  editBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.accent,
  },
  tiles: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  tile: {
    flex: 1,
    backgroundColor: Colors.bg2,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    alignItems: 'center',
    minHeight: 120,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  tilePrimary: {
    backgroundColor: Colors.accent,
  },
  ring: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  tileVal: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.text,
    fontFamily: Fonts.display,
  },
  tileValLight: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.white,
    fontFamily: Fonts.display,
  },
  tileUnit: { fontSize: 11, color: Colors.muted, marginTop: 2, fontWeight: '600' },
  tileUnitLight: { fontSize: 11, color: 'rgba(255,255,255,0.85)', marginTop: 2, fontWeight: '600' },
  progressCard: { padding: Spacing.md },
  progressTrack: {
    height: 8,
    backgroundColor: Colors.bg3,
    borderRadius: Radii.full,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.accent,
    borderRadius: Radii.full,
  },
  progressMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressPct: { fontSize: 12, color: Colors.textSecondary, fontWeight: '600' },
  progressGoal: { fontSize: 12, color: Colors.muted, fontWeight: '600' },
  input: {
    backgroundColor: Colors.bg3,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  editRow: { flexDirection: 'row', gap: Spacing.sm },
});
