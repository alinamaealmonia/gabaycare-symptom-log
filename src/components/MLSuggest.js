import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { suggestCategories } from '../lib/mlApi';
import { colors } from '../constants/theme';

/** Drop-in component: no changes to GabayCare's storage or history needed. */
export default function MLSuggest({ note, onApply }) {
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [message, setMessage] = useState('');
  const requestCounter = useRef(0);

  useEffect(() => {
    requestCounter.current += 1; // Invalidate older replies after note edits
    setSuggestions([]);
    setMessage('');
    setLoading(false);
  }, [note]);

  async function analyze() {
    if (loading || note.trim().length < 5) return;
    const requestId = ++requestCounter.current;
    setLoading(true);
    setSuggestions([]);
    setMessage('');
    try {
      const results = await suggestCategories(note);
      if (requestCounter.current !== requestId) return;
      setSuggestions(results);
      if (!results.length) setMessage('No confident match. You can select categories yourself.');
    } catch (error) {
      if (requestCounter.current !== requestId) return;
      setMessage(error.message || 'Could not reach MiniLM. Manual categorization is still available.');
    } finally {
      if (requestCounter.current === requestId) setLoading(false);
    }
  }

  return (
    <View style={styles.card}>
      <Text style={styles.kicker}>MINILM • MACHINE LEARNING</Text>
      <Text style={styles.title}>Suggest categories from this note</Text>
      <Text style={styles.hint}>MiniLM compares your words with example symptom descriptions. You will review the suggestions before saving.</Text>
      <Pressable accessibilityRole="button" onPress={analyze} disabled={loading || note.trim().length < 5}
        style={[styles.button, (loading || note.trim().length < 5) && styles.disabled]}>
        {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.buttonText}>✨ Suggest with MiniLM</Text>}
      </Pressable>
      {suggestions.length > 0 && (
        <View style={styles.results}>
          <Text style={styles.resultTitle}>Suggested categories (not diagnoses)</Text>
          <Text style={styles.labels}>{suggestions.map(item => item.label).join('  •  ')}</Text>
          <Pressable accessibilityRole="button" style={styles.apply} onPress={() => onApply(suggestions.map(item => item.id))}>
            <Text style={styles.applyText}>Add these categories to my selection</Text>
          </Pressable>
          <Text style={styles.small}>After adding, tap any category below to remove it if needed.</Text>
        </View>
      )}
      {Boolean(message) && <Text style={styles.message}>{message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 17, backgroundColor: colors.sageSoft, borderRadius: 18, marginTop: 13, marginBottom: 20 },
  kicker: { fontSize: 10, letterSpacing: 1, color: colors.sageDark, fontWeight: '800' },
  title: { fontSize: 16, fontWeight: '800', color: colors.ink, marginTop: 6 },
  hint: { color: colors.muted, fontSize: 12, lineHeight: 19, marginTop: 5, marginBottom: 13 },
  button: { minHeight: 47, borderRadius: 12, padding: 11, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.sageDark },
  disabled: { opacity: 0.5 },
  buttonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  results: { marginTop: 13, borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 12 },
  resultTitle: { fontSize: 12, fontWeight: '800', color: colors.ink },
  labels: { fontSize: 13, lineHeight: 20, marginTop: 7, color: colors.sageDark },
  apply: { padding: 10, borderWidth: 1, borderColor: colors.sage, backgroundColor: colors.white, borderRadius: 12, marginTop: 10, alignItems: 'center' },
  applyText: { color: colors.sageDark, fontWeight: '800', fontSize: 12 },
  small: { fontSize: 11, color: colors.muted, marginTop: 8, lineHeight: 17 },
  message: { fontSize: 12, lineHeight: 18, color: colors.ink, marginTop: 10 }
});
