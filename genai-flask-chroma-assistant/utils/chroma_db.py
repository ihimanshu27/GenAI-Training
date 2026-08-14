import chromadb

client = chromadb.PersistentClient(path="chroma_db")

collection = client.get_or_create_collection(name="genai_knowledge")

def search_documents(query_embedding, top_k=1):
    """
    Search ChromaDB for the most relevant documents."""
    results = collection.query(query_embeddings=[query_embedding],n_results=top_k)
    return results