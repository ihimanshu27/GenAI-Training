from sentence_transformers import SentenceTransformer  # pyright: ignore[reportMissingImports]
from sklearn.metrics.pairwise import cosine_similarity # pyright: ignore[reportMissingModuleSource]
import numpy as np 

# Step-1: Input Sentences
sentences = [
    "GenAI is transforming software development",
    "Artificial Intelligence is changing how developers work",
    "I love playing cricket on weekends"
]

# Step-2: Load Sentence Transformer Model
model = SentenceTransformer('all-MiniLM-L6-v2')

# Step-3: Generate Embeddings
embeddings = model.encode(sentences)

# Step-4: Print First 5 Dimensions of Each Embedding
print("First 5 Dimensions of Embeddings: \n")
for i, embedding in enumerate(embeddings):
    print(f"Sentence {i+1}:{sentences[i]}")
    print(np.round(embedding[:5], 4))
    print()

# Step-5: Calculate Cosine Similarity Matrix
similarity_matrix = cosine_similarity(embeddings)

# Step-6: Display Similarity Matrix
print("Cosine Similarity Matrix: \n")

for row in similarity_matrix:
    print([round(score, 4) for score in row])