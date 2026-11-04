# Synthetic notes for future evaluation

`synthetic_symptom_notes.csv` contains **25 fictional, English-language symptom observations** generated for an educational prototype. Each row has one or more manually assigned category labels (separated by `|`). No patient data is used.

These examples are **not** the training data for the selected pretrained Hugging Face model, and are **not** sufficient to demonstrate clinical validity, accuracy, or robustness.

For future model integration: construct category descriptions, compute cosine similarity between note and category embeddings, choose/calibrate multi-label thresholds on a separate development set, and evaluate precision, recall, F1, false positives/negatives, and performance on informal language. Keep training, calibration and test examples separate. Seek domain review before real-world use.
