/**
 * Expo public environment variables are bundled into your app. Put ONLY the
 * non-secret backend URL here, never an API token or patient information.
 */
const API_URL = (
  process.env.EXPO_PUBLIC_ML_API_URL ||
  'http://192.168.1.80:8000'
).replace(/\/+$/, '');

export async function suggestCategories(note) {
  if (!API_URL) {
    throw new Error('ML backend not configured. Add EXPO_PUBLIC_ML_API_URL to the project .env file.');
  }
  const controller = new AbortController();
  // First request may take longer while the backend loads MiniLM.
  const timer = setTimeout(() => controller.abort(), 120000);
  try {
    const response = await fetch(`${API_URL}/suggest`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ note: note.trim() }),
      signal: controller.signal,
    });
    if (!response.ok) {
      let message = `Backend returned HTTP ${response.status}.`;
      try { const body = await response.json(); message = body.detail || message; } catch (_) {}
      throw new Error(message);
    }
    const result = await response.json();
    if (!Array.isArray(result.suggestions) || result.model !== 'sentence-transformers/all-MiniLM-L6-v2') {
      throw new Error('Unexpected response from the MiniLM backend.');
    }
    return result.suggestions;
  } catch (error) {
    if (error.name === 'AbortError') throw new Error('MiniLM request timed out. Check your backend.');
    throw error;
  } finally {
    clearTimeout(timer);
  }
}
