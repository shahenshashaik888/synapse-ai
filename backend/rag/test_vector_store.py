from embedder import generate_embedding
from vector_store import store_embedding, search_embedding

documents = [
    "Python developer with FastAPI experience",
    "Machine learning engineer with NLP skills",
    "Frontend developer using React and Tailwind"
]

# Store embeddings
for doc in documents:

    embedding = generate_embedding(doc)

    store_embedding(doc, embedding)

print("Documents stored successfully")


# Search query
query = "AI and machine learning engineer"

query_embedding = generate_embedding(query)

results = search_embedding(query_embedding)

print("\nSearch Results:\n")

for result in results:

    print(result)