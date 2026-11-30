"""Algorithm tests with a fake embedder; these do NOT validate real MiniLM accuracy."""
import numpy as np
from backend.classifier import NoteCategorizer, PROTOTYPES, segments


class KeywordMock:
    """A deterministic stand-in so the matching logic can be tested offline."""
    def encode(self, sentences, normalize_embeddings=True):
        vectors = []
        vocab = [
            ("sleep", "slept", "night", "rest", "woke", "restless"),
            ("ate", "food", "meal", "appetite", "breakfast", "spoonfuls", "eating"),
            ("pain", "aching", "soreness", "discomfort"),
            ("cough", "breath", "breathing"),
            ("walking", "standing", "move", "changing positions", "assistance"),
        ]
        for text in sentences:
            t = text.lower()
            arr = np.asarray([sum(phrase in t for phrase in words) for words in vocab], dtype=np.float32)
            norm = np.linalg.norm(arr)
            vectors.append(arr / norm if norm else np.zeros(5, dtype=np.float32))
        return np.asarray(vectors, dtype=np.float32)


def test_categories_align_with_symptom_log():
    assert set(PROTOTYPES) == {"pain", "sleep", "appetite", "breathing", "movement"}


def test_split_two_symptoms():
    assert len(segments("Patient slept poorly and barely ate breakfast")) >= 3


def test_multiple_category_suggestions():
    predictor = NoteCategorizer(KeywordMock())
    ids = {s["id"] for s in predictor.suggest("Patient did not sleep well and barely ate breakfast")}
    assert {"sleep", "appetite"}.issubset(ids)


def test_unrecognized_text_returns_no_suggestions():
    predictor = NoteCategorizer(KeywordMock())
    assert predictor.suggest("The window was open today") == []
