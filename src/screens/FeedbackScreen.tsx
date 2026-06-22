// src/screens/FeedbackScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRunStore } from '../store/runStore';
import { Colors, Spacing, Radii } from '../theme';
import ScreenHeader from '../components/ScreenHeader';
import StarRating from '../components/StarRating';
import AppButton from '../components/AppButton';
import Card from '../components/Card';

export default function FeedbackScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { submitFeedback } = useRunStore();
  const [rating, setRating] = useState(0);
  const [text, setText] = useState('');

  const handleSubmit = () => {
    if (rating === 0) {
      Alert.alert('Rating required', 'Please select a star rating.');
      return;
    }
    submitFeedback(rating, text.trim());
    Alert.alert('Thank you!', 'Your feedback has been saved.', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={[styles.container, { paddingTop: insets.top }]}
        contentContainerStyle={{ paddingBottom: insets.bottom + Spacing.xl }}
        keyboardShouldPersistTaps="handled"
      >
        <ScreenHeader title="Feedback" subtitle="Help us improve RunX" showMenu={false} showBack />

        <View style={styles.section}>
          <Card>
            <Text style={styles.label}>Rate RunX</Text>
            <StarRating value={rating} onChange={setRating} />

            <Text style={[styles.label, { marginTop: Spacing.lg }]}>Your feedback</Text>
            <TextInput
              style={styles.input}
              value={text}
              onChangeText={setText}
              placeholder="Tell us what you think..."
              placeholderTextColor={Colors.muted}
              multiline
              numberOfLines={4}
            />

            <AppButton label="Submit Feedback" onPress={handleSubmit} style={{ marginTop: Spacing.md }} />
          </Card>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  section: { paddingHorizontal: Spacing.lg },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
    textAlign: 'center',
  },
  input: {
    backgroundColor: Colors.bg3,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    fontSize: 15,
    color: Colors.text,
    minHeight: 100,
    textAlignVertical: 'top',
  },
});
