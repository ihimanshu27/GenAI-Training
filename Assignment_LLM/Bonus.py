import warnings 
warnings.filterwarnings("ignore")

from sentence_transformers import SentenceTransformer # pyright: ignore[reportMissingImports]
from sklearn.metrics.pairwise import cosine_similarity # pyright: ignore[reportMissingModuleSource]
from dotenv import load_dotenv # pyright: ignore[reportMissingImports]
import numpy as np
import requests # pyright: ignore[reportMissingModuleSource]
import os

# Load API Key
load_dotenv()

API_KEY = os.getenv("ANTHROPIC_API_KEY")
ENDPOINT = "https://llmgw-wp.tekstac.com/v1/chat/completions"

headers = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json"
}

# Candidate Prompts
prompts = [
    "Explain Generative AI",
    "What is Machine Learning",
    "Describe Transformers in NLP",
    "What are Text Embeddings?"
]

# User Query
user_query = input("Enter your question: ")

# Load Embedding Model
model =  SentenceTransformer('all-MiniLM-L6-v2')

# Generate Embeddings 
prompt_embeddings = model.encode(prompts)
query_embedding = model.encode([user_query])

# Calculate Similarities 
similarities = cosine_similarity(query_embedding, prompt_embeddings)[0]

print("\nSimilarity Scores:\n")

for prompt, score in zip(prompts, similarities):
    print(f"{prompt} --> {score:.4f}")

# Find Best Match
best_index = np.argmax(similarities)
best_prompt = prompts[best_index]

print("\nMost Similar Prompt: ")
print(best_prompt)

# Send Only Best Prompt to LLM
payload = {
    "model": "global.anthropic.claude-sonnet-4-6",
    "messages": [
        {
            "role": "user",
            "content": best_prompt
        }
    ],
    "temperature": 0.7
}

try:
    response = requests.post(
        ENDPOINT,
        headers=headers,
        json=payload
    )
    result = response.json()

    print("\nLLM Response:\n")
    print(result["choices"][0]["message"]["content"])

except Exception as e:
    print("Error: ", e)
