import React from 'react';
import { ScrollView, Text, StyleSheet, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing } from '../theme';
import ScreenHeader from '../components/ScreenHeader';
import AppButton from '../components/AppButton';

export default function ContactScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={{ paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xxl }}
    >
      <ScreenHeader title="Contact" subtitle="We'd love to hear from you" showMenu={false} showBack />
      <Text style={styles.body}>
        For support, questions, or suggestions about RunX, reach out to us:
      </Text>
      <Text style={styles.email}>support@runx.app</Text>
      <AppButton
        label="Send Email"
        onPress={() => Linking.openURL('mailto:support@runx.app?subject=RunX%20Support')}
        style={{ marginTop: Spacing.lg }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  body: { fontSize: 16, lineHeight: 26, color: Colors.textSecondary, marginBottom: Spacing.md },
  email: { fontSize: 18, fontWeight: '700', color: Colors.accentDark },
});
