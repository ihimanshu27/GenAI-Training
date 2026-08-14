from utils.embeddings import get_embedding
from utils.chroma_db import collection

with open("knowledge.txt", "r",
          encoding="utf-8") as file:
    content = file.read()

chunks = [chunk.strip() for chunk in content.split("\n\n") if chunk.strip()]

print(f"Loaded {len(chunks)} chunks.")

for index, chunk in enumerate(chunks):
    embedding = get_embedding(chunk)
    collection.add(
        ids=[str(index)],
        documents=[chunk],
        embeddings=[embedding]
    )

print("Knowledge successfully stored in ChromaDB!")