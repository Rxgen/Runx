import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Radii } from '../theme';

interface Props {
  progress: number;
  height?: number;
}

export default function ProgressBar({ progress, height = 10 }: Props) {
  const pct = Math.min(100, Math.max(0, progress));
  return (
    <View style={[styles.track, { height }]}>
      <View style={[styles.fill, { width: `${pct}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    backgroundColor: Colors.bg3,
    borderRadius: Radii.full,
    overflow: 'hidden',
    width: '100%',
  },
  fill: {
    height: '100%',
    backgroundColor: Colors.accent,
    borderRadius: Radii.full,
  },
});
