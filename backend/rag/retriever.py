from rag.embedder import generate_embedding
from rag.vector_store import search_embedding


def retrieve_context(query):

    # Generate embedding
    query_embedding = generate_embedding(query)

    # Search vector DB
    results = search_embedding(query_embedding)

    # Build ranked context
    context_parts = []

    for result in results:

        chunk = result["chunk"]
        score = result["score"]

        context_parts.append(
            f"[Similarity Score: {score:.2f}]\n{chunk}"
        )

    context = "\n\n".join(context_parts)

    return context
