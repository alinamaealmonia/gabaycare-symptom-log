import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton, InfoCard, SectionTitle } from '../components/Shared';
import { colors } from '../constants/theme';

export default function HomeScreen({ logs, navigate }) {
  const latest = logs[0];
  return (
    <View>
      <SectionTitle kicker="Caregiving, one day at a time" title="Hello, caregiver 🌿" description="Keep simple, organized records of the symptoms and daily observations you notice during home care." />
      <View style={styles.hero}>
        <Text style={styles.heroTag}>YOUR CARE JOURNAL</Text>
        <Text style={styles.heroNumber}>{logs.length}</Text>
        <Text style={styles.heroLabel}>{logs.length === 1 ? 'saved observation' : 'saved observations'}</Text>
        <PrimaryButton label="+ Add a daily observation" onPress={() => navigate('log')} />
      </View>
      <Text style={styles.sectionLabel}>WHAT YOU CAN DO</Text>
      <View style={styles.features}>
        <InfoCard emoji="📝" title="Record observations" body="Write a short symptom note and assign categories." />
        <InfoCard emoji="🗂️" title="Review your history" body="See a dated list of previous entries." />
      </View>
      <Pressable style={styles.latest} onPress={() => navigate('history')} accessibilityRole="button">
        <Text style={styles.latestIcon}>🕊️</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.latestTitle}>{latest ? 'Your latest note is saved' : 'Your first note starts here'}</Text>
          <Text style={styles.latestBody} numberOfLines={2}>{latest ? latest.note : 'Start with one small observation. You can add more whenever you need.'}</Text>
        </View>
        <Text style={{ color: colors.sage, fontSize: 19 }}>›</Text>
      </Pressable>
      <Text style={styles.footnote}>For care documentation only. This prototype does not provide diagnoses or emergency medical advice.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.sageSoft, padding: 22, borderRadius: 24, marginBottom: 24 },
  heroTag: { fontSize: 11, fontWeight: '800', letterSpacing: 1.4, color: colors.sageDark },
  heroNumber: { fontSize: 54, fontWeight: '800', color: colors.sageDark, marginTop: 10 },
  heroLabel: { color: colors.sageDark, fontSize: 13, marginTop: -5, marginBottom: 19 },
  sectionLabel: { fontSize: 11, color: colors.muted, letterSpacing: 1.4, fontWeight: '800', marginBottom: 12 },
  features: { flexDirection: 'row', gap: 10, marginBottom: 18 },
  latest: { flexDirection: 'row', gap: 13, alignItems: 'center', borderColor: colors.line, borderWidth: 1, borderRadius: 18, padding: 14, backgroundColor: colors.white },
  latestIcon: { fontSize: 26 },
  latestTitle: { fontSize: 14, fontWeight: '800', color: colors.ink, marginBottom: 3 },
  latestBody: { fontSize: 12, color: colors.muted, lineHeight: 18 },
  footnote: { textAlign: 'center', fontSize: 11, lineHeight: 18, color: colors.muted, marginTop: 22 }
});
