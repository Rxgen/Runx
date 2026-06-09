import React from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing } from '../theme';
import ScreenHeader from '../components/ScreenHeader';

export default function AboutScreen() {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView style={[styles.container, { paddingTop: insets.top }]}>
      <ScreenHeader title="About Us" />
      <Text style={styles.body}>
        RunX is a simple running tracker built to help you stay active and reach your goals.
        {'\n\n'}
        Track your runs with GPS, set daily and personal distance targets, and watch your
        progress grow over time.
        {'\n\n'}
        Version 1.1.0
      </Text>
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
    paddingBottom: Spacing.xxl,
  },
});
