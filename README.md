# GabayCare Symptom Log — PIT 1 & PIT 2

A mobile symptom logging application developed using **React Native and Expo**, integrated with the **MiniLM machine learning model** for symptom-category suggestions.

This application is inspired by GabayCare's daily symptom logging feature and was developed separately for a Machine Learning class activity, not as the MIT capstone system.

## Project Overview

GabayCare Symptom Log is designed to help family caregivers organize daily patient observations. Caregivers can write short notes about a patient's condition, receive suggested symptom categories using machine learning, and review the suggestions before saving.

The application focuses on organizing caregiver observations rather than providing medical diagnoses.

## Features

- **Home Screen** – Displays a summary of saved observations.
- **Daily Symptom Logging** – Allows caregivers to record patient observations.
- **ML-Assisted Categorization** – Uses MiniLM to suggest relevant symptom categories.
- **Manual Category Selection** – Allows caregivers to accept, remove, or change suggested categories.
- **Observation History** – Displays previously saved observations and allows deletion.
- **Local Storage** – Stores observation records on the device using AsyncStorage.
- **ML Information Screen** – Explains how MiniLM supports symptom categorization.

## Machine Learning Integration

**Selected Model:** `sentence-transformers/all-MiniLM-L6-v2`

**Source:** https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2

MiniLM is a sentence-embedding model that converts text into numerical representations. The application uses semantic similarity to compare caregiver observations with predefined symptom-category descriptions.

The supported categories include:

- Pain / discomfort
- Sleep / rest
- Appetite / eating
- Breathing
- Movement / mobility
- Other observation

### How It Works

1. The caregiver enters a daily observation.
2. The mobile application sends the note to the Python FastAPI backend.
3. MiniLM converts the note and category descriptions into embeddings.
4. Cosine similarity is used to identify relevant categories.
5. The suggested categories are returned to the mobile application.
6. The caregiver reviews the suggestions before saving the observation.

**Example:**

Input: "Patient did not sleep well and barely ate breakfast."

Suggested categories: Sleep / rest, Appetite / eating.

These suggestions are based on semantic similarity and are not medical diagnoses or clinical predictions.

## Technologies Used

**Mobile Application**
- React Native
- Expo
- JavaScript
- AsyncStorage

**Machine Learning Backend**
- Python
- FastAPI
- Sentence Transformers
- MiniLM
- PyTorch
- Cosine similarity

**Deployment**
- Expo EAS Build for Android APK generation
- Render for hosting the Python machine learning API
- GitHub for source code management

## Project Structure

```text
gabaycare-symptom-log/
├── backend/
│   ├── classifier.py
│   ├── main.py
│   ├── requirements.txt
│   └── tests/
├── src/
│   ├── components/
│   │   ├── MLSuggest.js
│   │   └── Shared.js
│   ├── constants/
│   ├── lib/
│   │   ├── mlApi.js
│   │   └── storage.js
│   └── screens/
├── App.js
├── app.json
├── eas.json
├── package.json
└── README.md
```

## Running the Application

### Mobile Application

Install the required dependencies:

```bash
npm install
```

Create a `.env` file in the root directory and configure the machine learning API:

```env
EXPO_PUBLIC_ML_API_URL=https://YOUR-RENDER-SERVICE.onrender.com
```

Replace the example URL with your deployed backend address.

Start Expo:

```bash
npx expo start
```

Open the application using Expo Go or install a compatible Android APK.

### Python Backend

Create a Python virtual environment and install the required packages:

```bash
python -m venv .venv
```

Activate the environment and install the dependencies:

```bash
pip install -r backend/requirements.txt
```

Start the API from the project root:

```bash
python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000
```

The API documentation is available at:

`http://127.0.0.1:8000/docs`

## PIT 1 and PIT 2 Development

**PIT 1 — Mobile Application Development**

Developed the initial React Native application with manual symptom categorization, observation history, and local storage.

**PIT 2 — Machine Learning Integration**

Integrated the MiniLM machine learning model through a Python FastAPI backend. The updated application can request symptom-category suggestions based on caregiver observations while allowing users to review and correct the results.

An Android APK was generated using Expo EAS Build for installation and testing.

## Limitations

- MiniLM is not a clinical symptom classifier by default.
- Symptom-category suggestions have not undergone clinical validation.
- Machine learning predictions require access to the online backend.
- Local observation records are not encrypted.
- Performance on Filipino, Bisaya, and mixed-language observations has not been fully evaluated.
- The application does not provide diagnoses, severity assessment, emergency detection, or medical advice.

**Privacy Reminder:** This student prototype should only be tested using fictional or synthetic observations. Real patient identifiers and confidential medical information should not be entered.

## References

- [MiniLM Hugging Face Model](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2)
- [MiniLM Research Paper](https://arxiv.org/abs/2002.10957)
- [Sentence Transformers Documentation](https://www.sbert.net/)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)

---

**Project:** GabayCare Symptom Log

**Course Activity:** Machine Learning — PIT 1 and PIT 2

**Development Status:** Mobile application with integrated ML-assisted symptom categorization.
