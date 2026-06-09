// src/screens/AchievementScreen.tsx
import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getRandomQuote } from '../utils/quotes';
import { Colors, Spacing } from '../theme';
import AppButton from '../components/AppButton';

export default function AchievementScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const quote = useMemo(() => getRandomQuote(), []);

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom + Spacing.lg }]}>
      <Text style={styles.emoji}>🎉</Text>
      <Text style={styles.title}>Daily Goal Complete!</Text>
      <Text style={styles.subtitle}>You hit your distance target today. Amazing work!</Text>
      <View style={styles.quoteBox}>
        <Text style={styles.quote}>"{quote}"</Text>
      </View>
      <AppButton label="Continue" onPress={() => router.replace('/(tabs)')} size="lg" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  emoji: { fontSize: 64, marginBottom: Spacing.lg },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.accentDark,
    fontFamily: 'BarlowCondensed_800ExtraBold',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  quoteBox: {
    backgroundColor: Colors.accentLight,
    borderRadius: 14,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
    width: '100%',
  },
  quote: {
    fontSize: 16,
    color: Colors.text,
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 24,
  },
});
