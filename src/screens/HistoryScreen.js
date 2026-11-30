
import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { getCategory } from '../constants/categories';
import { colors } from '../constants/theme';
import { PrimaryButton, SectionTitle } from '../components/Shared';

function createSummary(logs) {
  const counts = new Map();

  logs.forEach(log => {
    new Set(log.categories || []).forEach(id => {
      const category = getCategory(id);
      if (!category) return;

      const previous = counts.get(id);
      counts.set(id, {
        ...category,
        id,
        count: (previous?.count || 0) + 1
      });
    });
  });

  const categories = Array.from(counts.values())
    .sort((a, b) => b.count - a.count);

  return {
    total: logs.length,
    categories,
    mostRecorded: categories[0] || null
  };
}

export default function HistoryScreen({ logs, onDelete, navigate }) {
  const [activeCategory, setActiveCategory] = useState(null);
  const summary = createSummary(logs);
  const maxCount = summary.mostRecorded?.count || 1;

  // Only display observations matching the selected category.
  const filteredLogs = activeCategory
    ? logs.filter(item =>
        (item.categories || []).includes(activeCategory)
      )
    : logs;

  const selectedCategory = summary.categories.find(
    item => item.id === activeCategory
  );

  function selectCategory(id) {
    // Tapping the same category again removes the filter.
    setActiveCategory(previous => previous === id ? null : id);
  }

  return (
    <View>
      <SectionTitle
        kicker="Saved locally"
        title="Observation history"
        description="Review previous observations and explore recorded symptom categories."
      />

      {logs.length > 0 && (
        <View style={styles.summaryCard}>
          <Text style={styles.summaryKicker}>
            GABAYCARE • CARE OVERVIEW
          </Text>

          <Text style={styles.summaryTitle}>
            🌿 Care Summary
          </Text>

          <Text style={styles.summarySubtitle}>
            Overview of recorded caregiver observations
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>
                Total observations
              </Text>
              <Text style={styles.statNumber}>
                {summary.total}
              </Text>
            </View>

            <View style={styles.statBox}>
              <Text style={styles.statLabel}>
                Most recorded category
              </Text>
              <Text style={styles.topCategory}>
                {summary.mostRecorded?.name || 'None'}
              </Text>
            </View>
          </View>

          <Text style={styles.sectionHeading}>
            Recorded categories
          </Text>

          <Text style={styles.tapHint}>
            Tap a category to view its observations and dates.
          </Text>

          {summary.categories.map(category => {
            const active = activeCategory === category.id;

            return (
              <Pressable
                key={category.id}
                accessibilityRole="button"
                accessibilityLabel={`View ${category.name} observations`}
                accessibilityState={{ selected: active }}
                onPress={() => selectCategory(category.id)}
                style={[
                  styles.categoryRow,
                  active && styles.categoryRowActive
                ]}
              >
                <View style={styles.categoryHeader}>
                  <Text style={styles.categoryName}>
                    {category.emoji} {category.name}
                  </Text>

                  <Text style={styles.categoryCount}>
                    {category.count} {category.count === 1
                      ? 'entry'
                      : 'entries'}
                  </Text>
                </View>

                <View style={styles.barBackground}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        width: `${
                          (category.count / maxCount) * 100
                        }%`
                      }
                    ]}
                  />
                </View>

                {active && (
                  <Text style={styles.selectedHint}>
                    ✓ Viewing this category
                  </Text>
                )}
              </Pressable>
            );
          })}

          <View style={styles.summaryNote}>
            <Text style={styles.summaryNoteTitle}>
              Summary of observations
            </Text>

            <Text style={styles.summaryBody}>
              {summary.mostRecorded
                ? `Based on ${summary.total} saved observations, ${summary.mostRecorded.name.toLowerCase()} is the most frequently recorded category, appearing in ${summary.mostRecorded.count} entries.`
                : 'No categories have been recorded.'}
            </Text>

            <Text style={styles.disclaimer}>
              This summary counts recorded categories only.
              It does not diagnose illness or assess symptom severity.
            </Text>
          </View>
        </View>
      )}

      {logs.length === 0 ? (
        <View style={styles.empty}>
          <Text style={{ fontSize: 38, marginBottom: 12 }}>
            📖
          </Text>
          <Text style={styles.emptyTitle}>
            No observations yet
          </Text>
          <Text style={styles.emptyText}>
            Your saved notes will appear here after
            you add your first entry.
          </Text>
          <PrimaryButton
            label="Add your first note"
            onPress={() => navigate('log')}
          />
        </View>
      ) : (
        <>
          <View style={styles.historyHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.historyHeading}>
                {activeCategory
                  ? `${selectedCategory?.name || 'Selected'} history`
                  : 'Previous observations'}
              </Text>

              <Text style={styles.historyCount}>
                {filteredLogs.length} {
                  filteredLogs.length === 1
                    ? 'observation'
                    : 'observations'
                }
              </Text>
            </View>

            {activeCategory && (
              <Pressable
                accessibilityRole="button"
                onPress={() => setActiveCategory(null)}
                style={styles.showAllButton}
              >
                <Text style={styles.showAllText}>
                  Show all
                </Text>
              </Pressable>
            )}
          </View>

          {filteredLogs.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyText}>
                No observations found for this category.
              </Text>
              <PrimaryButton
                label="Show all observations"
                onPress={() => setActiveCategory(null)}
              />
            </View>
          ) : (
            filteredLogs.map(item => (
              <View key={item.id} style={styles.entry}>
                <View style={styles.entryHeader}>
                  <Text style={styles.date}>
                    {new Date(item.createdAt).toLocaleString(
                      undefined,
                      {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                        hour: 'numeric',
                        minute: '2-digit'
                      }
                    )}
                  </Text>

                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Delete observation"
                    hitSlop={10}
                    onPress={() => {
                      Alert.alert(
                        'Delete this observation?',
                        'This action cannot be undone.',
                        [
                          { text: 'Cancel', style: 'cancel' },
                          {
                            text: 'Delete',
                            style: 'destructive',
                            onPress: () => onDelete(item.id)
                          }
                        ]
                      );
                    }}
                  >
                    <Text style={styles.delete}>
                      Delete
                    </Text>
                  </Pressable>
                </View>

                <Text style={styles.note}>
                  {item.note}
                </Text>

                <View style={styles.chips}>
                  {(item.categories || []).map(id => {
                    const category = getCategory(id);

                    return category ? (
                      <Text key={id} style={styles.chip}>
                        {category.emoji} {category.name}
                      </Text>
                    ) : null;
                  })}
                </View>
              </View>
            ))
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  summaryCard: {
    backgroundColor: colors.sageSoft,
    borderRadius: 22,
    padding: 17,
    marginBottom: 25
  },
  summaryKicker: {
    color: colors.sageDark,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.4
  },
  summaryTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.ink,
    marginTop: 10
  },
  summarySubtitle: {
    fontSize: 12,
    lineHeight: 19,
    color: colors.muted,
    marginTop: 5,
    marginBottom: 17
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: 13,
    minHeight: 100,
    justifyContent: 'center'
  },
  statLabel: {
    fontSize: 11,
    lineHeight: 16,
    color: colors.muted,
    marginBottom: 7
  },
  statNumber: {
    fontSize: 34,
    fontWeight: '800',
    color: colors.sageDark
  },
  topCategory: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.sageDark,
    lineHeight: 19
  },
  sectionHeading: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: 5
  },
  tapHint: {
    fontSize: 11,
    color: colors.muted,
    marginBottom: 13
  },
  categoryRow: {
    padding: 10,
    borderRadius: 12,
    marginBottom: 7
  },
  categoryRowActive: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.sage
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 7
  },
  categoryName: {
    flex: 1,
    fontSize: 12,
    color: colors.ink,
    fontWeight: '700'
  },
  categoryCount: {
    fontSize: 11,
    color: colors.muted,
    marginLeft: 8
  },
  barBackground: {
    height: 7,
    backgroundColor: colors.white,
    borderRadius: 10,
    overflow: 'hidden'
  },
  barFill: {
    height: '100%',
    backgroundColor: colors.sage,
    borderRadius: 10
  },
  selectedHint: {
    fontSize: 11,
    color: colors.sageDark,
    fontWeight: '700',
    marginTop: 8
  },
  summaryNote: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: 14,
    marginTop: 10
  },
  summaryNoteTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: 7
  },
  summaryBody: {
    fontSize: 12,
    lineHeight: 20,
    color: colors.ink
  },
  disclaimer: {
    fontSize: 10,
    lineHeight: 16,
    color: colors.muted,
    marginTop: 12
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    gap: 10
  },
  historyHeading: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.ink
  },
  historyCount: {
    fontSize: 11,
    color: colors.muted,
    marginTop: 4
  },
  showAllButton: {
    backgroundColor: colors.sageSoft,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 12
  },
  showAllText: {
    color: colors.sageDark,
    fontSize: 12,
    fontWeight: '800'
  },
  empty: {
    padding: 24,
    backgroundColor: colors.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center'
  },
  emptyTitle: {
    color: colors.ink,
    fontWeight: '800',
    fontSize: 19
  },
  emptyText: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 7,
    marginBottom: 18
  },
  entry: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12
  },
  entryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 12
  },
  date: {
    color: colors.muted,
    fontWeight: '700',
    fontSize: 12
  },
  delete: {
    color: colors.danger,
    fontWeight: '700',
    fontSize: 12
  },
  note: {
    fontSize: 14,
    lineHeight: 22,
    color: colors.ink
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 14
  },
  chip: {
    overflow: 'hidden',
    backgroundColor: colors.sageSoft,
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 11,
    fontSize: 11,
    color: colors.sageDark,
    fontWeight: '700'
  }
});
