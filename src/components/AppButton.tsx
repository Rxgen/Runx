import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
} from 'react-native';
import { Colors, Radii, Spacing, Fonts } from '../theme';

interface Props {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'outline' | 'black' | 'white';
  size?: 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
}

export default function AppButton({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled,
  loading,
  style,
}: Props) {
  const isPrimary = variant === 'primary';
  const isBlack = variant === 'black';
  const isWhite = variant === 'white';
  const isDanger = variant === 'danger';
  const isOutline = variant === 'outline';

  const spinnerColor =
    isOutline || isWhite ? Colors.accent : '#fff';

  return (
    <TouchableOpacity
      style={[
        styles.btn,
        size === 'lg' && styles.btnLg,
        isPrimary && styles.primary,
        variant === 'secondary' && styles.secondary,
        isBlack && styles.black,
        isWhite && styles.white,
        isDanger && styles.danger,
        isOutline && styles.outline,
        (disabled || loading) && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.85}
    >
      {loading ? (
        <ActivityIndicator color={spinnerColor} />
      ) : (
        <Text
          style={[
            styles.label,
            size === 'lg' && styles.labelLg,
            (isPrimary || isBlack || isDanger) && styles.labelLight,
            isWhite && styles.labelDark,
            isOutline && styles.labelOutline,
          ]}
        >
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    borderRadius: Radii.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  btnLg: {
    minHeight: 52,
    paddingVertical: 14,
  },
  primary: { backgroundColor: Colors.accent },
  secondary: { backgroundColor: Colors.accentLight },
  black: { backgroundColor: Colors.black },
  white: { backgroundColor: Colors.white },
  danger: { backgroundColor: Colors.danger },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: Colors.accent,
  },
  disabled: { opacity: 0.5 },
  label: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text,
    fontFamily: Fonts.displayBold,
  },
  labelLg: { fontSize: 16 },
  labelLight: { color: '#fff' },
  labelDark: { color: Colors.text },
  labelOutline: { color: Colors.accent },
});
