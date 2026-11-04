import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@gabaycare_symptom_logs_v1';

export async function loadLogs() {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return [];
  const data = JSON.parse(raw);
  if (!Array.isArray(data)) return [];
  return data.filter(item => item && typeof item.id === 'string' && typeof item.note === 'string');
}

export async function saveLogs(logs) {
  await AsyncStorage.setItem(KEY, JSON.stringify(logs));
}
