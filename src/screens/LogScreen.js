import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import { CATEGORIES } from '../constants/categories';
import { colors } from '../constants/theme';
import { Pill, PrimaryButton, SectionTitle } from '../components/Shared';
import MLSuggest from '../components/MLSuggest';

export default function LogScreen({ onSave, navigate }) {
  const [note, setNote] = useState('');
  const [selected, setSelected] = useState([]);
  const [saving, setSaving] = useState(false);

  function toggle(id) {
    setSelected(items => items.includes(id) ? items.filter(item => item !== id) : [...items, id]);
  }

  async function submit() {
    if (saving) return;
    const clean = note.trim();
    if (clean.length < 5) {
      Alert.alert('Add a little more detail', 'Please write at least five characters about the observation.');
      return;
    }
    if (selected.length === 0) {
      Alert.alert('Choose a category', 'Select at least one category for this entry.');
      return;
    }
    setSaving(true);
    const saved = await onSave({ note: clean, categories: selected });
    setSaving(false);
    if (saved) {
      setNote('');
      setSelected([]);
      navigate('history');
    }
  }

  return (
    <View>
      <SectionTitle kicker="Daily symptom logging" title="Add an observation" description="Write what you noticed during care. Keep it factual and use your own words." />
      <Text style={styles.label}>WHAT DID YOU NOTICE?</Text>
      <TextInput
        accessibilityLabel="Daily observation text"
        style={styles.input}
        placeholder="Example: Slept poorly last night and ate only a little breakfast."
        placeholderTextColor="#9AA6A0"
        multiline
        maxLength={1000}
        value={note}
        onChangeText={setNote}
        textAlignVertical="top"
      />
      <Text style={styles.counter}>{note.length}/1000 characters</Text>
      <MLSuggest note={note} onApply={(ids) => setSelected(previous => [...new Set([...previous, ...ids])])} />
      <Text style={[styles.label, { marginTop: 19 }]}>SELECT ONE OR MORE CATEGORIES</Text>
      <Text style={styles.hint}>Categories can be selected manually, or suggested by MiniLM above. You can correct them before saving.</Text>
      <View style={styles.pills}>
        {CATEGORIES.map(item => <Pill key={item.id} label={item.name} emoji={item.emoji} selected={selected.includes(item.id)} onPress={() => toggle(item.id)} />)}
      </View>
      <View style={styles.notice}>
        <Text style={styles.noticeTitle}>✨ How suggestions work</Text>
        <Text style={styles.noticeBody}>MiniLM suggests categories using semantic similarity. Review each suggestion before saving; it does not assess symptom severity.</Text>
      </View>
      <PrimaryButton label={saving ? 'Saving…' : 'Save observation'} onPress={submit} disabled={saving} />
      <Text style={styles.footnote}>Avoid entering names or identifying patient details in this student prototype. Records are stored locally on the device without encryption.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 11, letterSpacing: 1.1, color: colors.ink, fontWeight: '800', marginBottom: 10 },
  input: { backgroundColor: colors.white, borderColor: colors.line, borderWidth: 1, borderRadius: 18, padding: 17, height: 155, fontSize: 15, lineHeight: 23, color: colors.ink },
  counter: { marginTop: 7, fontSize: 11, textAlign: 'right', color: colors.muted },
  hint: { fontSize: 12, lineHeight: 19, color: colors.muted, marginBottom: 13 },
  pills: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 20 },
  notice: { backgroundColor: colors.peach, borderRadius: 17, padding: 16, marginBottom: 18 },
  noticeTitle: { fontSize: 13, color: colors.peachDark, fontWeight: '800', marginBottom: 5 },
  noticeBody: { color: colors.ink, lineHeight: 20, fontSize: 12 },
  footnote: { color: colors.muted, fontSize: 11, lineHeight: 18, marginTop: 14, textAlign: 'center' }
});
