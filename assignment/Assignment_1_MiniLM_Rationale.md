# Assignment 1 — Model Selection and Rationale

**Proposed application:** GabayCare-Inspired Mobile Symptom Log (separate class prototype)  
**Title:** ML-Assisted Categorization of Caregiver Symptom Notes Using MiniLM

## 1. Concept and real-world problem

Family caregivers who provide home-based palliative care often record daily observations about a patient's condition in their own words. A single note may mention several concerns, such as poor sleep, reduced food intake, or difficulty moving. When these notes accumulate, organizing them into consistent symptom-related categories for later review can be difficult.

For my machine learning assignment, I propose an optional note-categorization feature based on GabayCare's daily symptom logging function. A caregiver would type an observation, and the application would suggest relevant categories such as sleep, appetite, pain, breathing, and mobility. The caregiver would review or correct the suggestions before saving. This feature would organize written notes; it would not diagnose illness or interpret symptom severity.

## 2. Selected model and architecture

I selected the open-source `sentence-transformers/all-MiniLM-L6-v2` model from Hugging Face. It is a compact Transformer-based sentence encoder that converts text into 384-dimensional embeddings. Instead of searching only for exact words, embeddings allow comparisons based on semantic similarity. For example, “barely ate breakfast” may be similar in meaning to a description of reduced appetite even without sharing the same wording.

For future integration, the application could compare the embedding of a caregiver's note with embeddings representing predefined symptom categories, using cosine similarity to rank possible labels. Notes can contain several symptoms, so multiple category suggestions would be reviewed by the caregiver rather than automatically accepted.

## 3. Dataset and relevance

According to its published Hugging Face model card, `all-MiniLM-L6-v2` was fine-tuned on a large general-purpose collection of sentence pairs using contrastive learning. That dataset helped the model learn semantic similarity, but it was **not** specifically collected from palliative-care caregivers.

To evaluate whether it is useful for this application, I propose a small, carefully labeled collection of **synthetic English caregiver notes** covering the selected symptom categories. These examples would be used only for preliminary testing and threshold calibration, not represented as clinical records or as the original model's training data. Before real-world use, more representative consented, de-identified notes and expert review would be needed.

## 4. Why this model fits better than alternatives

A keyword-based method might miss informal phrases or synonyms that do not exactly match the category names. MiniLM is more suitable for exploring semantic matching because it encodes the meaning of short sentences. Compared with a larger Transformer such as BERT-base, MiniLM has a smaller model footprint, which can reduce memory and inference costs for a student prototype. It is also available as a pretrained model, so extensive training from scratch is not necessary.

However, MiniLM does not automatically provide reliable medical symptom labels. The category descriptions, similarity thresholds, and multi-label behavior would have to be designed and evaluated. An alternative supervised classifier may ultimately perform better if enough accurately labeled caregiver notes become available. English-language training also makes performance on Filipino, Bisaya, or mixed-language notes uncertain.

## 5. Conclusion and trade-offs

I chose MiniLM because it offers a practical balance of semantic understanding, manageable resource requirements, and ease of prototyping. It addresses a specific documentation problem: helping caregivers organize short, everyday symptom observations into searchable categories. Its key advantages are pretrained sentence embeddings and simpler future integration through a backend API. Its limitations are domain mismatch, uncertain multilingual performance, and the need to validate suggestions against properly labeled examples. The proposed tool is for documentation support only and would leave final category selection to the caregiver.

## References

1. Sentence Transformers. *all-MiniLM-L6-v2 model card*. https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2
2. Wang, W. et al. (2020). *MiniLM: Deep Self-Attention Distillation for Task-Agnostic Compression of Pre-Trained Transformers*. https://arxiv.org/abs/2002.10957
3. Sentence Transformers Documentation. https://www.sbert.net/
