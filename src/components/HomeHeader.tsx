import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppMenuButton } from './AppMenu';
import { Colors, Spacing, Radii, Fonts } from '../theme';

export default function HomeHeader() {
  return (
    <View style={styles.wrap}>
      <View style={styles.brand}>
        <View style={styles.logoWrap}>
          <Ionicons name="flash-outline" size={14} color={Colors.accent} style={styles.bolt1} />
          <Ionicons name="flash-outline" size={10} color={Colors.accent} style={styles.bolt2} />
          <Ionicons name="footsteps" size={28} color={Colors.accent} />
        </View>
        <Text style={styles.brandText}>
          <Text style={styles.run}>Run</Text>
          <Text style={styles.x}>x</Text>
        </Text>
      </View>
      <AppMenuButton variant="floating" />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  logoWrap: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  bolt1: { position: 'absolute', left: 0, top: 10 },
  bolt2: { position: 'absolute', left: 4, top: 18, opacity: 0.6 },
  brandText: { fontSize: 26, fontFamily: Fonts.display },
  run: { color: Colors.text, fontWeight: '800' },
  x: { color: Colors.accent, fontWeight: '800' },
});
