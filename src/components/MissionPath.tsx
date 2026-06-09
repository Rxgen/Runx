import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MissionMilestone } from '../utils/milestones';
import { Colors, Radii, Spacing } from '../theme';

interface Props {
  milestones: MissionMilestone[];
  currentKm: number;
  targetKm: number;
  progress: number;
}

export default function MissionPath({ milestones, currentKm, targetKm, progress }: Props) {
  const pct = Math.min(100, Math.max(0, progress));

  return (
    <View style={styles.wrap}>
      <View style={styles.heroRow}>
        <View style={styles.runnerCircle}>
          <Text style={styles.runnerEmoji}>🏃</Text>
        </View>
        <View style={styles.heroText}>
          <Text style={styles.heroLabel}>Mission progress</Text>
          <Text style={styles.heroPct}>{pct}%</Text>
          <Text style={styles.heroKm}>
            {currentKm.toFixed(1)} / {targetKm} km
          </Text>
        </View>
      </View>

      <View style={styles.trackWrap}>
        <View style={styles.trackBg}>
          <View style={[styles.trackFill, { height: `${pct}%` }]} />
        </View>

        <View style={styles.milestoneList}>
          <MissionNode
            label="Launch"
            sub="0 km"
            done={currentKm > 0}
            active={currentKm === 0}
          />

          {milestones.map((m, i) => {
            const nextIndex = milestones.findIndex((x) => !x.completed);
            return (
              <MissionNode
                key={m.km}
                label={m.label}
                sub={`${m.km} km`}
                done={m.completed}
                active={i === nextIndex}
              />
            );
          })}
        </View>
      </View>
    </View>
  );
}

function MissionNode({
  label,
  sub,
  done,
  active,
}: {
  label: string;
  sub: string;
  done: boolean;
  active: boolean;
}) {
  return (
    <View style={[styles.node, active && styles.nodeActive]}>
      <View style={[styles.tick, done && styles.tickDone, active && !done && styles.tickActive]}>
        <Text style={[styles.tickText, done && styles.tickTextDone]}>
          {done ? '✓' : active ? '●' : ''}
        </Text>
      </View>
      <View style={styles.nodeInfo}>
        <Text style={[styles.nodeLabel, done && styles.nodeLabelDone]}>{label}</Text>
        <Text style={styles.nodeSub}>{sub}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: Spacing.sm },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
    backgroundColor: Colors.accentLight,
    borderRadius: Radii.md,
    padding: Spacing.md,
  },
  runnerCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.bg2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.accent,
  },
  runnerEmoji: { fontSize: 28 },
  heroText: { flex: 1 },
  heroLabel: { fontSize: 12, color: Colors.textSecondary, fontWeight: '600' },
  heroPct: {
    fontSize: 32,
    fontWeight: '800',
    color: Colors.accentDark,
    fontFamily: 'BarlowCondensed_800ExtraBold',
    lineHeight: 36,
  },
  heroKm: { fontSize: 14, color: Colors.textSecondary, marginTop: 2 },
  trackWrap: { flexDirection: 'row', gap: Spacing.md },
  trackBg: {
    width: 8,
    backgroundColor: Colors.bg3,
    borderRadius: Radii.full,
    overflow: 'hidden',
    minHeight: 220,
  },
  trackFill: {
    width: '100%',
    backgroundColor: Colors.accent,
    borderRadius: Radii.full,
    position: 'absolute',
    bottom: 0,
  },
  milestoneList: { flex: 1, gap: Spacing.md, paddingBottom: Spacing.xs },
  node: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.sm,
    borderRadius: Radii.sm,
  },
  nodeActive: {
    backgroundColor: Colors.accentMuted,
  },
  tick: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Colors.border,
    backgroundColor: Colors.bg2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tickDone: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accentDark,
  },
  tickActive: {
    borderColor: Colors.accent,
    borderWidth: 2.5,
  },
  tickText: { fontSize: 16, fontWeight: '800', color: Colors.accentDark },
  tickTextDone: { color: '#fff', fontSize: 18 },
  nodeInfo: { flex: 1 },
  nodeLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text,
  },
  nodeLabelDone: { color: Colors.accentDark },
  nodeSub: { fontSize: 12, color: Colors.muted, marginTop: 2 },
});
