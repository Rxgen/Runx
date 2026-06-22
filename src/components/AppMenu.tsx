import React, { useEffect, useRef, useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radii, Fonts, Shadow } from '../theme';

type IconName = keyof typeof Ionicons.glyphMap;

interface MenuItem {
  label: string;
  route: string;
  icon: IconName;
}

const MENU_ITEMS: MenuItem[] = [
  { label: 'Settings', route: '/settings', icon: 'settings-outline' },
  { label: 'About Us', route: '/about', icon: 'information-circle-outline' },
  { label: 'Privacy Policy', route: '/privacy', icon: 'shield-checkmark-outline' },
  { label: 'Contact', route: '/contact', icon: 'mail-outline' },
  { label: 'Rate & Feedback', route: '/feedback', icon: 'chatbubble-ellipses-outline' },
];

export function AppMenuButton({ variant = 'default' }: { variant?: 'default' | 'floating' }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);
  const slide = useRef(new Animated.Value(-300)).current;

  useEffect(() => {
    Animated.timing(slide, {
      toValue: open ? 0 : -300,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [open, slide]);

  const navigate = (route: string) => {
    setOpen(false);
    router.push(route as never);
  };

  return (
    <>
      <TouchableOpacity
        style={[styles.menuBtn, variant === 'floating' && styles.menuBtnFloating]}
        onPress={() => setOpen(true)}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        accessibilityLabel="Open menu"
      >
        <Ionicons name="menu-outline" size={26} color={Colors.text} />
      </TouchableOpacity>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
          <Animated.View
            style={[
              styles.panel,
              {
                paddingTop: insets.top + Spacing.lg,
                transform: [{ translateX: slide }],
              },
            ]}
          >
            <Pressable onPress={(e) => e.stopPropagation()}>
              <View style={styles.panelHeader}>
                <Text style={styles.panelTitle}>Menu</Text>
                <TouchableOpacity onPress={() => setOpen(false)} hitSlop={12}>
                  <Ionicons name="close-outline" size={28} color={Colors.text} />
                </TouchableOpacity>
              </View>

              <Text style={styles.panelSub}>RunX</Text>

              {MENU_ITEMS.map((item, i) => (
                <TouchableOpacity
                  key={item.route}
                  style={[styles.menuRow, i < MENU_ITEMS.length - 1 && styles.menuBorder]}
                  onPress={() => navigate(item.route)}
                  activeOpacity={0.7}
                >
                  <View style={styles.menuIconWrap}>
                    <Ionicons name={item.icon} size={22} color={Colors.accentDark} />
                  </View>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                  <Ionicons name="chevron-forward-outline" size={18} color={Colors.muted} />
                </TouchableOpacity>
              ))}
            </Pressable>
          </Animated.View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  menuBtn: {
    width: 44,
    height: 44,
    borderRadius: Radii.sm,
    backgroundColor: Colors.bg3,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  menuBtnFloating: {
    backgroundColor: Colors.white,
    borderColor: 'transparent',
    borderRadius: Radii.md,
    ...Shadow.menuBtn,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(30, 58, 30, 0.35)',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  panel: {
    width: 300,
    height: '100%',
    backgroundColor: Colors.bg2,
    paddingHorizontal: Spacing.lg,
    borderRightWidth: 1,
    borderRightColor: Colors.border,
    shadowColor: '#1E3A1E',
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
  },
  panelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  panelTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.text,
    fontFamily: Fonts.display,
  },
  panelSub: {
    fontSize: 13,
    color: Colors.muted,
    marginBottom: Spacing.xl,
    fontWeight: '600',
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  menuBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.accentLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
});
