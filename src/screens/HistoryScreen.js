import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { getCategory } from '../constants/categories';
import { colors } from '../constants/theme';
import { PrimaryButton, SectionTitle } from '../components/Shared';

export default function HistoryScreen({ logs, onDelete, navigate }) {
  return (
    <View>
      <SectionTitle kicker="Saved locally" title="Observation history" description="Review previously recorded notes. Each entry has the categories you selected yourself." />
      {logs.length === 0 ? (
        <View style={styles.empty}>
          <Text style={{ fontSize: 38, marginBottom: 12 }}>📖</Text>
          <Text style={styles.emptyTitle}>No observations yet</Text>
          <Text style={styles.emptyText}>Your saved notes will appear here after you add your first entry.</Text>
          <PrimaryButton label="Add your first note" onPress={() => navigate('log')} />
        </View>
      ) : logs.map(item => (
        <View key={item.id} style={styles.entry}>
          <View style={styles.entryHeader}>
            <Text style={styles.date}>{new Date(item.createdAt).toLocaleString(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' })}</Text>
            <Pressable accessibilityRole="button" accessibilityLabel="Delete observation" hitSlop={10} onPress={() => {
              Alert.alert('Delete this observation?', 'This action cannot be undone.', [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Delete', style: 'destructive', onPress: () => onDelete(item.id) }
              ]);
            }}>
              <Text style={styles.delete}>Delete</Text>
            </Pressable>
          </View>
          <Text style={styles.note}>{item.note}</Text>
          <View style={styles.chips}>
            {(item.categories || []).map(id => {
              const category = getCategory(id);
              return category ? <Text key={id} style={styles.chip}>{category.emoji} {category.name}</Text> : null;
            })}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  empty: { padding: 24, backgroundColor: colors.white, borderRadius: 20, borderWidth: 1, borderColor: colors.line, alignItems: 'center' },
  emptyTitle: { color: colors.ink, fontWeight: '800', fontSize: 19 },
  emptyText: { color: colors.muted, fontSize: 13, lineHeight: 21, textAlign: 'center', marginTop: 7, marginBottom: 18 },
  entry: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, borderRadius: 18, padding: 16, marginBottom: 12 },
  entryHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 12 },
  date: { color: colors.muted, fontWeight: '700', fontSize: 12 },
  delete: { color: colors.danger, fontWeight: '700', fontSize: 12 },
  note: { fontSize: 14, lineHeight: 22, color: colors.ink },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginTop: 14 },
  chip: { overflow: 'hidden', backgroundColor: colors.sageSoft, paddingHorizontal: 9, paddingVertical: 7, borderRadius: 11, fontSize: 11, color: colors.sageDark, fontWeight: '700' }
});
