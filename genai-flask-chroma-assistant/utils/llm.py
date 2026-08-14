import os
import requests
from dotenv import load_dotenv

load_dotenv(override=True)

API_KEY = os.getenv("ANTHROPIC_API_KEY")
ENDPOINT = os.getenv("LLM_ENDPOINT")
MODEL = os.getenv("LLM_MODEL")

def generate_answer(prompt):
    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json"
    }

    payload = {
        "model": MODEL,
        "messages": [
            {
                "role": "user",
                "content": prompt
            }
        ],
        "max_tokens": 300
    }

    response = requests.post(
        ENDPOINT,
        headers= headers,
        json=payload
    )

    if response.status_code == 401:
        return "Invalid API Key."
    
    if response.status_code == 404:
        return "Endpoint not found."
    
    if response.status_code == 405:
        return "HTTP Method Not Allowed."

    if response.status_code == 200:
        data = response.json()
        return data["choices"][0]["message"]["content"]
    return f"Error: {response.status_code}: {response.text}"
    
    
