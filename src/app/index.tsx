import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function HomeScreen() {
  const [snacks, setSnacks] = useState(0);
  const [focused, setFocused] = useState(false);
  const dark = useColorScheme() === 'dark';
  const mood = snacks === 0 ? 'A little peckish' : snacks < 3 ? 'Very happy' : 'Full of love';

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.header}>
            <View style={styles.headerCopy}>
              <ThemedText type="small" themeColor="textSecondary">Your little companion</ThemedText>
              <ThemedText style={styles.heading} accessibilityRole="header">Hello, friend.</ThemedText>
            </View>
            <View style={[styles.avatar, dark && styles.avatarDark]} accessibilityElementsHidden>
              <ThemedText style={styles.avatarText}>p.</ThemedText>
            </View>
          </View>

          <View style={styles.habitat}>
            <View style={styles.habitatHeader}>
              <ThemedText style={styles.habitatLabel}>Meet Pip</ThemedText>
              <View style={styles.moodBadge}>
                <View style={styles.statusDot} />
                <ThemedText style={styles.badgeText}>Ready for company</ThemedText>
              </View>
            </View>
            <View style={styles.creatureStage} accessible accessibilityLabel={`Pip, a little blue creature. ${mood}.`}>
              <View style={styles.ground} />
              <View style={[styles.ear, styles.earLeft]} />
              <View style={[styles.ear, styles.earRight]} />
              <View style={styles.creature}>
                <View style={styles.eyes}>
                  <View style={styles.eye} />
                  <View style={styles.eye} />
                </View>
                <View style={styles.cheeks}>
                  <View style={styles.cheek} />
                  <View style={styles.cheek} />
                </View>
                <View style={[styles.smile, snacks > 0 && styles.happySmile]} />
              </View>
              <View style={[styles.foot, styles.footLeft]} />
              <View style={[styles.foot, styles.footRight]} />
            </View>
            <ThemedText style={styles.pipName}>Small creature. Big appetite.</ThemedText>
            <ThemedText style={styles.habitatDescription}>A little care makes Pip&apos;s day.</ThemedText>
          </View>

          <View style={styles.stats}>
            <View style={styles.stat}>
              <ThemedText type="small" themeColor="textSecondary">Pip&apos;s mood</ThemedText>
              <ThemedText style={styles.statValue}>{mood}</ThemedText>
            </View>
            <View style={[styles.divider, dark && styles.dividerDark]} />
            <View style={styles.stat}>
              <ThemedText type="small" themeColor="textSecondary">Snacks this visit</ThemedText>
              <ThemedText style={styles.statValue}>{snacks}</ThemedText>
            </View>
          </View>

          <View style={styles.careSection}>
            <ThemedText style={styles.sectionTitle} accessibilityRole="header">A moment for Pip</ThemedText>
            <ThemedText themeColor="textSecondary">Start with a snack and watch that smile grow.</ThemedText>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityHint="Gives Pip a snack and updates their mood."
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onPress={() => setSnacks((count) => count + 1)}
            style={({ pressed }) => [styles.snackButton, pressed && styles.snackButtonPressed, focused && styles.snackButtonFocused]}>
            <ThemedText style={styles.buttonLabel}>Give Pip a snack</ThemedText>
            <ThemedText style={styles.buttonArrow} accessible={false}>+</ThemedText>
          </Pressable>
          <ThemedText accessibilityLiveRegion="polite" type="small" themeColor="textSecondary" style={styles.feedback}>
            {snacks === 0 ? 'Your new friendship starts here.' : `Pip says thanks! ${snacks} ${snacks === 1 ? 'snack' : 'snacks'} enjoyed this visit.`}
          </ThemedText>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  content: {
    width: '100%', maxWidth: 560, alignSelf: 'center',
    paddingHorizontal: Spacing.four, paddingTop: Spacing.four,
    paddingBottom: BottomTabInset + Spacing.four, gap: Spacing.four,
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
  headerCopy: { flex: 1, gap: Spacing.one },
  heading: { fontSize: 34, lineHeight: 42, fontWeight: '700', letterSpacing: -1 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#E9EDFF', alignItems: 'center', justifyContent: 'center' },
  avatarDark: { backgroundColor: '#252C49' },
  avatarText: { fontSize: 24, lineHeight: 30, fontWeight: '700' },
  habitat: { backgroundColor: '#DAEEAA', borderRadius: 16, padding: Spacing.four, alignItems: 'center' },
  habitatHeader: { width: '100%', flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: Spacing.two },
  habitatLabel: { color: '#273C1B', fontSize: 16, fontWeight: '700' },
  moodBadge: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#365A27' },
  badgeText: { fontSize: 12, lineHeight: 18, color: '#365027' },
  creatureStage: { height: 224, width: 224, marginVertical: Spacing.two },
  ground: { position: 'absolute', width: 180, height: 28, backgroundColor: '#B7D384', borderRadius: 90, bottom: 13, left: 22 },
  ear: { position: 'absolute', width: 48, height: 77, borderRadius: 24, backgroundColor: '#388FE6', top: 17 },
  earLeft: { left: 43, transform: [{ rotate: '-22deg' }] },
  earRight: { right: 43, transform: [{ rotate: '22deg' }] },
  creature: { position: 'absolute', left: 28, top: 61, width: 168, height: 142, backgroundColor: '#58A9F5', borderRadius: 65, alignItems: 'center' },
  eyes: { flexDirection: 'row', gap: 42, marginTop: 44 },
  eye: { width: 12, height: 18, backgroundColor: '#102A43', borderRadius: 6 },
  cheeks: { position: 'absolute', top: 67, flexDirection: 'row', gap: 85 },
  cheek: { width: 23, height: 11, borderRadius: 12, backgroundColor: '#F5ADB1' },
  smile: { width: 25, height: 14, marginTop: 7, borderBottomWidth: 3, borderLeftWidth: 3, borderRightWidth: 3, borderColor: '#102A43', borderBottomLeftRadius: 15, borderBottomRightRadius: 15 },
  happySmile: { height: 23, backgroundColor: '#102A43', borderBottomLeftRadius: 18, borderBottomRightRadius: 18 },
  foot: { position: 'absolute', width: 48, height: 23, borderRadius: 15, backgroundColor: '#388FE6', bottom: 15 },
  footLeft: { left: 40 },
  footRight: { right: 40 },
  pipName: { color: '#273C1B', fontSize: 22, lineHeight: 29, fontWeight: '700', textAlign: 'center' },
  habitatDescription: { color: '#365027', fontSize: 14, lineHeight: 22, textAlign: 'center', marginTop: Spacing.two },
  stats: { flexDirection: 'row', alignItems: 'stretch', gap: Spacing.three },
  stat: { flex: 1, gap: Spacing.two },
  statValue: { fontSize: 18, lineHeight: 25, fontWeight: '700' },
  divider: { width: 1, backgroundColor: '#E0E1E6' },
  dividerDark: { backgroundColor: '#2E3135' },
  careSection: { gap: Spacing.two, marginTop: Spacing.two },
  sectionTitle: { fontSize: 22, lineHeight: 28, fontWeight: '700' },
  snackButton: { backgroundColor: '#284ACB', minHeight: 58, paddingVertical: Spacing.three, paddingHorizontal: Spacing.four, borderRadius: 16, flexDirection: 'row', alignItems: 'center', gap: Spacing.three, borderWidth: 2, borderColor: 'transparent' },
  snackButtonPressed: { backgroundColor: '#1C359C' },
  snackButtonFocused: { borderColor: '#96B8FF' },
  buttonLabel: { color: '#FFFFFF', fontWeight: '700', flex: 1 },
  buttonArrow: { color: '#FFFFFF', fontSize: 26, lineHeight: 28 },
  feedback: { textAlign: 'center', marginTop: -Spacing.two },
});
