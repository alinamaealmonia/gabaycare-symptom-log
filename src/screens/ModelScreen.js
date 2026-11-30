import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SectionTitle } from '../components/Shared';
import { colors } from '../constants/theme';

const steps = [
  { number: '01', title: 'Caregiver writes a note', body: 'Example: “Did not sleep well and ate very little.”' },
  { number: '02', title: 'MiniLM computes embeddings', body: 'The note and predefined category descriptions become numeric vectors.' },
  { number: '03', title: 'Categories are ranked', body: 'Cosine similarity can be used to suggest relevant categories.' },
  { number: '04', title: 'Caregiver reviews suggestions', body: 'The final category selections remain under the user’s control.' }
];

export default function ModelScreen() {
  return (
    <View>
      <SectionTitle kicker="PIT 2 • Model integration" title="How MiniLM works" description="The Log screen now requests real MiniLM suggestions from the Python API when configured and online. You review the categories before saving." />
      <View style={styles.banner}>
        <Text style={styles.bannerLabel}>SELECTED HUGGING FACE MODEL</Text>
        <Text style={styles.bannerTitle}>all-MiniLM-L6-v2</Text>
        <Text style={styles.bannerText}>A compact sentence-embedding model for semantic similarity, proposed for symptom-note categorization.</Text>
      </View>
      {steps.map((step, index) => (
        <View style={styles.stepRow} key={step.number}>
          <View style={styles.stepIndex}><Text style={styles.stepNumber}>{step.number}</Text></View>
          <View style={[styles.stepBody, index === steps.length - 1 && { marginBottom: 0 }]}>
            <Text style={styles.stepTitle}>{step.title}</Text>
            <Text style={styles.stepDescription}>{step.body}</Text>
          </View>
        </View>
      ))}
      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerTitle}>Important limitation</Text>
        <Text style={styles.disclaimerText}>MiniLM is not a clinical symptom classifier by default. Proposed category suggestions require evaluation using properly labeled example notes. No diagnosis, severity scoring, or safety triage is provided.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: { backgroundColor: colors.sageDark, borderRadius: 20, padding: 21, marginBottom: 25 },
  bannerLabel: { color: '#BDD7C9', fontSize: 10, letterSpacing: 1.1, fontWeight: '800', marginBottom: 8 },
  bannerTitle: { color: colors.white, fontSize: 23, fontWeight: '800', marginBottom: 8 },
  bannerText: { color: '#E2EDE6', fontSize: 13, lineHeight: 20 },
  stepRow: { flexDirection: 'row', gap: 14 },
  stepIndex: { borderRadius: 14, backgroundColor: colors.sageSoft, width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  stepNumber: { color: colors.sageDark, fontSize: 13, fontWeight: '800' },
  stepBody: { flex: 1, paddingTop: 3, marginBottom: 23 },
  stepTitle: { fontSize: 15, color: colors.ink, fontWeight: '800', marginBottom: 4 },
  stepDescription: { fontSize: 12, lineHeight: 20, color: colors.muted },
  disclaimer: { borderRadius: 17, padding: 17, backgroundColor: colors.peach, marginTop: 8 },
  disclaimerTitle: { color: colors.peachDark, fontSize: 13, fontWeight: '800', marginBottom: 5 },
  disclaimerText: { color: colors.ink, fontSize: 12, lineHeight: 20 }
});
