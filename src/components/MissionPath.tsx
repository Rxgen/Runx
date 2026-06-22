import React from 'react';

import { View, Text, StyleSheet } from 'react-native';

import { MissionMilestone } from '../utils/milestones';

import { Colors, Radii, Spacing } from '../theme';

import { getTrendingProgressColor } from '../utils/progressColor';



interface Props {

  milestones: MissionMilestone[];

  currentKm: number;

  targetKm: number;

  progress: number;

}



export default function MissionPath({ milestones, currentKm, targetKm, progress }: Props) {

  const pct = Math.min(100, Math.max(0, progress));

  const fillColor = getTrendingProgressColor(pct);

  const nextIndex = milestones.findIndex((x) => !x.completed);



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

          <View

            style={[

              styles.trackFill,

              { height: `${pct}%`, backgroundColor: fillColor },

            ]}

          />

          {pct > 5 ? (

            <View

              style={[

                styles.trackGlow,

                { height: `${pct}%`, backgroundColor: fillColor },

              ]}

            />

          ) : null}

        </View>



        <View style={styles.milestoneList}>

          <MissionNode

            label="Launch"

            sub="0 km"

            done={currentKm > 0}

            active={currentKm === 0}

            upcoming={false}

          />



          {milestones.map((m, i) => (

            <MissionNode

              key={m.km}

              label={m.label}

              sub={`${m.km} km`}

              done={m.completed}

              active={i === nextIndex}

              upcoming={!m.completed && i === nextIndex}

            />

          ))}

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

  upcoming,

}: {

  label: string;

  sub: string;

  done: boolean;

  active: boolean;

  upcoming: boolean;

}) {

  return (

    <View

      style={[

        styles.node,

        active && styles.nodeActive,

        upcoming && styles.nodeUpcoming,

      ]}

    >

      <View

        style={[

          styles.tick,

          done && styles.tickDone,

          upcoming && styles.tickUpcoming,

        ]}

      >

        <Text style={[styles.tickText, done && styles.tickTextDone]}>

          {done ? '✓' : upcoming ? '→' : ''}

        </Text>

      </View>

      <View style={styles.nodeInfo}>

        <Text

          style={[

            styles.nodeLabel,

            done && styles.nodeLabelDone,

            upcoming && styles.nodeLabelUpcoming,

          ]}

        >

          {label}

        </Text>

        <Text style={[styles.nodeSub, upcoming && styles.nodeSubUpcoming]}>{sub}</Text>

        {upcoming ? <Text style={styles.nextTag}>Next up</Text> : null}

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

    width: 10,

    backgroundColor: Colors.bg3,

    borderRadius: Radii.full,

    overflow: 'hidden',

    minHeight: 240,

    position: 'relative',

  },

  trackFill: {

    width: '100%',

    borderRadius: Radii.full,

    position: 'absolute',

    top: 0,

    left: 0,

  },

  trackGlow: {

    width: '100%',

    borderRadius: Radii.full,

    position: 'absolute',

    top: 0,

    left: 0,

    opacity: 0.4,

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

  nodeUpcoming: {

    backgroundColor: Colors.accentLight,

    borderWidth: 1,

    borderColor: Colors.accent,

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

  tickUpcoming: {

    borderColor: Colors.accentDark,

    borderWidth: 2.5,

    backgroundColor: Colors.accentLight,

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

  nodeLabelUpcoming: {

    fontSize: 17,

    fontWeight: '800',

    color: Colors.accentDark,

  },

  nodeSub: { fontSize: 12, color: Colors.muted, marginTop: 2 },

  nodeSubUpcoming: { color: Colors.textSecondary, fontWeight: '600' },

  nextTag: {

    fontSize: 10,

    fontWeight: '800',

    color: Colors.accentDark,

    letterSpacing: 0.6,

    marginTop: 4,

  },

});

