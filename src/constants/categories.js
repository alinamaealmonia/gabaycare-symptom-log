// Category labels are organizing aids only: they do not determine causes or clinical severity.
export const CATEGORIES = [
  { id: 'pain', name: 'Pain / discomfort', emoji: '🩹', description: 'Pain, aching, soreness, or physical discomfort.' },
  { id: 'sleep', name: 'Sleep / rest', emoji: '🌙', description: 'Trouble sleeping, waking often, restlessness, or fatigue.' },
  { id: 'appetite', name: 'Appetite / eating', emoji: '🥣', description: 'Poor appetite, eating less, food intake, or difficulty eating.' },
  { id: 'breathing', name: 'Breathing', emoji: '🌬️', description: 'Breathlessness, coughing, or breathing-related observations.' },
  { id: 'movement', name: 'Movement / mobility', emoji: '🚶', description: 'Walking, standing, mobility, weakness, or needing help moving.' },
  { id: 'other', name: 'Other observation', emoji: '📝', description: 'Any other symptom or caregiving observation.' }
];

export const getCategory = id => CATEGORIES.find(item => item.id === id);
