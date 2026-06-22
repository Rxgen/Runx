import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Fonts } from '../theme';
import { AppMenuButton } from './AppMenu';

interface Props {
  title: string;
  subtitle?: string;
  badge?: string;
  showMenu?: boolean;
  showBack?: boolean;
}

export default function ScreenHeader({
  title,
  subtitle,
  badge,
  showMenu = true,
  showBack = false,
}: Props) {
  const router = useRouter();

  return (
    <View style={styles.wrap}>
      <View style={styles.topRow}>
        {showMenu ? (
          <AppMenuButton />
        ) : showBack ? (
          <TouchableOpacity
            style={styles.sideBtn}
            onPress={() => router.back()}
            hitSlop={12}
          >
            <Ionicons name="arrow-back-outline" size={24} color={Colors.text} />
          </TouchableOpacity>
        ) : (
          <View style={styles.sideSpacer} />
        )}

        <View style={styles.textCol}>
          {badge ? <Text style={styles.badge}>{badge}</Text> : null}
          <Text style={styles.title}>{title}</Text>
        </View>

        <View style={styles.sideSpacer} />
      </View>

      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  textCol: { flex: 1 },
  sideBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  sideSpacer: { width: 44 },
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
    fontFamily: Fonts.display,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 6,
    marginLeft: 44 + Spacing.sm,
    lineHeight: 22,
  },
});
