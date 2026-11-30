import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Keyboard, Platform, Pressable, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import HomeScreen from './src/screens/HomeScreen';
import LogScreen from './src/screens/LogScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import ModelScreen from './src/screens/ModelScreen';
import { colors } from './src/constants/theme';
import { loadLogs, saveLogs } from './src/lib/storage';

const TABS = [
  { id: 'home', label: 'Home', symbol: '⌂' },
  { id: 'log', label: 'Log', symbol: '+' },
  { id: 'history', label: 'History', symbol: '▤' },
  { id: 'model', label: 'ML info', symbol: '✧' }
];

export default function App() {
  const [tab, setTab] = useState('home');
  const [logs, setLogs] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let active = true;
    loadLogs().then(items => {
      if (active) setLogs(items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    }).catch(() => {
      if (active) setLoadError(true);
    }).finally(() => {
      if (active) setLoaded(true);
    });
    return () => { active = false; };
  }, []);

  const navigate = useCallback(next => {
    Keyboard.dismiss();
    setTab(next);
  }, []);

  const addLog = useCallback(async values => {
    if (loadError) {
      Alert.alert('Storage unavailable', 'Saved records could not be loaded. Restart the app before saving to avoid losing existing entries.');
      return false;
    }
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      createdAt: new Date().toISOString(),
      note: values.note,
      categories: values.categories
    };
    const next = [entry, ...logs];
    try {
      await saveLogs(next);
      setLogs(next);
      return true;
    } catch (err) {
      Alert.alert('Could not save', 'The observation was not saved. Please try again.');
      return false;
    }
  }, [logs, loadError]);

  const deleteLog = useCallback(async id => {
    const next = logs.filter(item => item.id !== id);
    try {
      await saveLogs(next);
      setLogs(next);
    } catch (err) {
      Alert.alert('Could not delete', 'Please try again.');
    }
  }, [logs]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <View style={styles.brandRow}>
        <View style={styles.brandMark}><Text style={styles.brandGlyph}>✿</Text></View>
        <View>
          <Text style={styles.brandName}>gabay<Text style={{ color: colors.sage }}>care</Text></Text>
          <Text style={styles.brandSub}>SYMPTOM LOG PROTOTYPE</Text>
        </View>
        <View style={styles.student}><Text style={styles.studentText}>PIT 2</Text></View>
      </View>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
        {!loaded ? <ActivityIndicator size="large" color={colors.sage} style={{ marginTop: 80 }} /> : (
          <>
            {loadError ? <Text style={styles.warning}>Unable to read saved notes. Please restart the app. Saving is temporarily disabled.</Text> : null}
            {tab === 'home' && <HomeScreen logs={logs} navigate={navigate} />}
            {tab === 'log' && <LogScreen onSave={addLog} navigate={navigate} />}
            {tab === 'history' && <HistoryScreen logs={logs} onDelete={deleteLog} navigate={navigate} />}
            {tab === 'model' && <ModelScreen />}
          </>
        )}
      </ScrollView>
      <View style={styles.tabBar}>
        {TABS.map(item => (
          <Pressable key={item.id} accessibilityRole="tab" accessibilityState={{ selected: tab === item.id }} onPress={() => navigate(item.id)} style={styles.tab}>
            <Text style={[styles.tabSymbol, tab === item.id && styles.tabActive]}>{item.symbol}</Text>
            <Text style={[styles.tabLabel, tab === item.id && styles.tabActive]}>{item.label}</Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background, paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) : 0 },
  brandRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 21, paddingVertical: 15, borderBottomColor: colors.line, borderBottomWidth: 1 },
  brandMark: { width: 39, height: 39, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.sageSoft, marginRight: 10 },
  brandGlyph: { color: colors.sage, fontSize: 27 },
  brandName: { color: colors.ink, fontSize: 21, fontWeight: '900', letterSpacing: -0.7 },
  brandSub: { fontSize: 8, letterSpacing: 1.4, fontWeight: '700', color: colors.muted, marginTop: -1 },
  student: { marginLeft: 'auto', borderRadius: 12, backgroundColor: colors.peach, paddingVertical: 7, paddingHorizontal: 12 },
  studentText: { color: colors.peachDark, fontWeight: '800', fontSize: 11 },
  content: { paddingHorizontal: 21, paddingTop: 26, paddingBottom: 35, flexGrow: 1 },
  tabBar: { flexDirection: 'row', backgroundColor: colors.white, borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 10, paddingBottom: Platform.OS === 'android' ? 15 : 8, paddingHorizontal: 10 },
  tab: { alignItems: 'center', justifyContent: 'center', flex: 1, gap: 4, minHeight: 48 },
  tabSymbol: { color: '#9AA9A1', fontSize: 25, fontWeight: '600', lineHeight: 26 },
  tabLabel: { color: '#9AA9A1', fontSize: 10, fontWeight: '700' },
  tabActive: { color: colors.sage },
  warning: { color: colors.danger, fontSize: 12, lineHeight: 19, marginBottom: 18 }
});
