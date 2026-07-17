from rag.embedder import generate_embedding

sample_text = """
Python developer with FastAPI and AI experience
"""

embedding = generate_embedding(sample_text)

print("Embedding Length:", len(embedding))
print(embedding[:10])