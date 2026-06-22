import React from 'react';

import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import { useRouter } from 'expo-router';

import { MissionRecord } from '../store/runStore';

import { Colors, Spacing, Radii, Fonts } from '../theme';

import ProgressBar from './ProgressBar';

import Card from './Card';



interface Props {

  mission: MissionRecord;

  progressPct: number;

}



export default function MissionReminderCard({ mission, progressPct }: Props) {

  const router = useRouter();



  return (

    <TouchableOpacity activeOpacity={0.85} onPress={() => router.push('/(tabs)/journey')}>

      <Card style={styles.card}>

        <Text style={styles.badge}>YOUR MISSION</Text>

        <Text style={styles.title}>{mission.title}</Text>

        {mission.why ? (

          <Text style={styles.why} numberOfLines={2}>"{mission.why}"</Text>

        ) : null}

        <View style={styles.pctRow}>

          <Text style={styles.pct}>{progressPct}%</Text>

          <Text style={styles.pctLabel}>mission complete</Text>

        </View>

        <ProgressBar progress={progressPct} height={12} />

      </Card>

    </TouchableOpacity>

  );

}



const styles = StyleSheet.create({

  card: {

    borderColor: Colors.accent,

    borderWidth: 1.5,

    backgroundColor: Colors.accentLight,

  },

  badge: {

    fontSize: 10,

    fontWeight: '800',

    color: Colors.accentDark,

    letterSpacing: 1.2,

    marginBottom: Spacing.xs,

  },

  title: {

    fontSize: 20,

    fontWeight: '800',

    color: Colors.text,

    fontFamily: Fonts.display,

    marginBottom: Spacing.xs,

  },

  why: {

    fontSize: 14,

    color: Colors.textSecondary,

    fontStyle: 'italic',

    lineHeight: 20,

    marginBottom: Spacing.md,

  },

  pctRow: {

    flexDirection: 'row',

    alignItems: 'baseline',

    gap: Spacing.sm,

    marginBottom: Spacing.sm,

  },

  pct: {

    fontSize: 28,

    fontWeight: '800',

    color: Colors.accentDark,

    fontFamily: Fonts.display,

  },

  pctLabel: {

    fontSize: 12,

    color: Colors.textSecondary,

    fontWeight: '600',

  },

});

