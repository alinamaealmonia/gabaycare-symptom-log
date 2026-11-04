# GabayCare Symptom Log — PIT 1 Mobile App

A small, standalone **React Native + Expo** mobile prototype inspired by the **Daily Symptom Logging** feature of GabayCare. This is a **separate Machine Learning class activity**, not an update to the MIT capstone.

## What works in PIT 1

- **Home screen** with a quick summary of saved observations.
- **Daily symptom log**: write observations and manually select one or more symptom categories.
- **History screen**: browse dated saved observations and delete entries.
- **ML plan screen**: describes proposed future MiniLM classification (not implemented).
- **Local persistence** using AsyncStorage. No account or backend is required.

## Not included yet

- Machine learning inference or automatic category suggestions.
- Cloud synchronization, doctor accounts, patient records, or medical advice.
- Secure storage for sensitive medical data.

> **Prototype-only safety note:** Do not input real patient identifiers, clinical records, or confidential information. AsyncStorage is unencrypted. The application does **not** diagnose conditions, detect emergencies, or determine severity.

## Tech stack

- React Native 0.86.x, React 19.2.3
- Expo SDK 57 (chosen for compatibility with physical-device Expo Go during the SDK 58 transition)
- `@react-native-async-storage/async-storage` for local persistence
- JavaScript with no navigation framework dependency; navigation is managed by a simple tab state

## Requirements

- Node.js 22.13 or newer, with npm
- Android phone with a compatible Expo Go build **or** a suitable emulator
- Laptop and phone on the same network, or try `npx expo start --tunnel` if local discovery fails

## Run the app

Extract the ZIP, open the extracted `gabaycare-symptom-log` folder in VS Code, then run:

```bash
npm install
npx expo install --fix
npx expo start
```

Open the project by scanning Expo's QR code with Expo Go on an Android device. If you receive an Expo Go SDK mismatch, use the version selector at https://expo.dev/go to install a compatible Expo Go build (SDK 57) for Android, or upgrade the project according to Expo documentation.

### Demonstration checklist

1. Open **Home** and review the number of saved observations.
2. Open **Log**, enter a fictional observation, and choose one or more categories.
3. Tap **Save observation**.
4. Open **History** and verify that the saved entry appears. Close/reopen the app; verify it remains saved.
5. Delete the entry and verify it disappears.
6. Open **ML plan** and explain the proposed model selection.

## Assignment 1: proposed model

**Title:** *ML-Assisted Categorization of Caregiver Symptom Notes Using MiniLM*

Selected open-source Hugging Face model:

https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2

MiniLM produces **384-dimensional sentence embeddings**. The proposed future algorithm would:

1. Encode a short English caregiver note and category descriptions.
2. Compute cosine similarity to rank symptom categories.
3. Suggest one or more categories only after evaluation against labeled examples.
4. Require caregiver review before saving the categories.

**Important:** MiniLM is a semantic similarity encoder, **not a pretrained clinical multi-label symptom classifier**. Category performance has not been validated. `assessments/synthetic_symptom_notes.csv` is a small **illustrative, synthetic evaluation set** authored for teaching; it is not the dataset used to train the Hugging Face model, and it must not be represented as real clinical data.

The model card describes fine-tuning on a large corpus of general sentence pairs using a contrastive objective; the dataset is not specific to palliative care. The synthetic examples are for *future local evaluation* after model integration.

## Proposed architecture (not implemented)

```
React Native mobile UI
       |
       | REST request: journal text (with consent)
       v
Python/FastAPI backend (future)
       |
       +-- SentenceTransformer all-MiniLM-L6-v2
       +-- Symptom category description embeddings
       +-- Cosine similarity / calibrated thresholds
       |
       v
Ranked category suggestions --> caregiver confirms / edits --> log
```

Do not send identifiable patient information to a backend without secure storage, access control, consent, and necessary privacy safeguards.

## Report 1 — GitHub repository

Create a new **empty** GitHub repo named `gabaycare-symptom-log`. From inside the extracted project folder:

```bash
git init
git add .
git commit -m "PIT 1: GabayCare symptom log mobile prototype"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/gabaycare-symptom-log.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username. Submit your **actual repository URL** for Report 1; a ZIP file by itself is not a GitHub repo submission.

## References

- Hugging Face model card: https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2
- MiniLM paper: https://arxiv.org/abs/2002.10957
- Sentence Transformers docs: https://www.sbert.net/
- Expo app setup: https://docs.expo.dev/get-started/create-a-project/
- Expo Go: https://expo.dev/go
