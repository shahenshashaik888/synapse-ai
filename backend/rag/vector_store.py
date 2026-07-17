import faiss
import numpy as np

# Create FAISS index
dimension = 384

index = faiss.IndexFlatL2(dimension)

stored_chunks = []


def store_embedding(text, embedding):

    global stored_chunks

    embedding = np.array([embedding]).astype("float32")

    index.add(embedding)

    stored_chunks.append(text)


def search_embedding(query_embedding, top_k=3):

    query_embedding = np.array([query_embedding]).astype("float32")

    distances, indices = index.search(query_embedding, top_k)

    results = []

    for i, idx in enumerate(indices[0]):

        if idx < len(stored_chunks):

            results.append({
                "chunk": stored_chunks[idx],
                "score": float(distances[0][i])
            })

    return results