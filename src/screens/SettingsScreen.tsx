// src/screens/SettingsScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRunStore } from '../store/runStore';
import { Colors, Spacing, Radii } from '../theme';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import AppButton from '../components/AppButton';

export default function SettingsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { dailyGoalKm, setDailyGoalKm, history, deleteRun } = useRunStore();
  const [goalInput, setGoalInput] = useState(String(dailyGoalKm));

  const saveDailyGoal = () => {
    const km = parseFloat(goalInput);
    if (isNaN(km) || km <= 0) {
      Alert.alert('Invalid', 'Enter a valid distance in km.');
      return;
    }
    setDailyGoalKm(km);
    Alert.alert('Saved', `Daily goal set to ${km} km.`);
  };

  const clearData = () => {
    Alert.alert('Clear all runs?', 'This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear',
        style: 'destructive',
        onPress: () => history.forEach((r) => deleteRun(r.id)),
      },
    ]);
  };

  const links = [
    { label: 'About Us', route: '/about' as const },
    { label: 'Privacy Policy', route: '/privacy' as const },
    { label: 'Contact', route: '/contact' as const },
    { label: 'Rate & Feedback', route: '/feedback' as const },
  ];

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={{ paddingBottom: insets.bottom + 90 }}
    >
      <ScreenHeader title="Settings" />

      <View style={styles.section}>
        <Card>
          <Text style={styles.label}>Daily Distance Target (km)</Text>
          <TextInput
            style={styles.input}
            value={goalInput}
            onChangeText={setGoalInput}
            keyboardType="decimal-pad"
            placeholderTextColor={Colors.muted}
          />
          <AppButton label="Save Daily Goal" onPress={saveDailyGoal} variant="secondary" />
        </Card>
      </View>

      <View style={styles.section}>
        <Card style={{ padding: 0 }}>
          {links.map((link, i) => (
            <TouchableOpacity
              key={link.route}
              style={[styles.linkRow, i < links.length - 1 && styles.linkBorder]}
              onPress={() => router.push(link.route)}
            >
              <Text style={styles.linkText}>{link.label}</Text>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          ))}
        </Card>
      </View>

      <View style={styles.section}>
        <AppButton label="Clear All Run Data" onPress={clearData} variant="outline" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  section: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.md },
  label: { fontSize: 13, fontWeight: '600', color: Colors.textSecondary, marginBottom: Spacing.sm },
  input: {
    backgroundColor: Colors.bg3,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    fontSize: 16,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  linkBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  linkText: { fontSize: 16, color: Colors.text, fontWeight: '500' },
  chevron: { fontSize: 22, color: Colors.muted },
});
