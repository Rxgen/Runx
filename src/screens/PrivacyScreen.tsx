import React from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing } from '../theme';
import ScreenHeader from '../components/ScreenHeader';

export default function PrivacyScreen() {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView style={[styles.container, { paddingTop: insets.top }]}>
      <ScreenHeader title="Privacy Policy" showMenu={false} showBack />
      <Text style={styles.body}>
        RunX stores all your run data locally on your device using AsyncStorage. We do not
        collect, upload, or share your personal running data with any server.
        {'\n\n'}
        Location data is used only while the app is running to calculate distance and show
        your route. You can revoke location permission at any time in your phone settings.
        {'\n\n'}
        Feedback you submit is stored locally on your device.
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
