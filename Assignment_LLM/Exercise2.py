import warnings
warnings.filterwarnings("ignore")
import requests # pyright: ignore[reportMissingModuleSource]
import os
import json
from dotenv import load_dotenv  # pyright: ignore[reportMissingImports]

# Load environment variables
load_dotenv(override= True)
API_KEY = os.getenv("ANTHROPIC_API_KEY")

ENDPOINT = "https://llmgw-wp.tekstac.com/v1/chat/completions"

headers = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json"
}

def ask_llm(prompt, temperature=0.7):
    payload ={
        "model": "global.anthropic.claude-sonnet-4-6",
        "messages": [
            {
                "role": "system",
                "content": "You are a helpful AI assistant"
            },
            {
                "role": "user",
                "content": prompt
            }
        ],
        "temperature": temperature
    }

    try:
        response = requests.post(
            ENDPOINT,
            headers=headers,
            json=payload,
            timeout=30
        )
        response.raise_for_status()
        json_response = response.json()

        print("\n===== FULL JSON RESPONSE =====")
        print(json_response)

        assistant_reply = json_response["choices"][0]["message"]["content"]
        print("\n===== ASSISTANT REPLY =====")
        print(assistant_reply)
        return assistant_reply
    except requests.exceptions.RequestException as e:
        print("\nAPI Error:", e)
    except KeyError:
        print("\nUnexpected response format")
    return None

print("===== QUERY 1 =====")
query1 = input("Enter your first question: ")
response1 = ask_llm(query1, temperature=0.7)
print("\n" + "="*50)

print("===== QUERY 2 =====")
query2 = input("Enter your second question: ")
response2 = ask_llm(query2, temperature=0.7)
print("\n" + "="*50)

print("\n===== RESPONSE COMPARISON =====")
print("Question 1: ", query1)
print("Question 2: ", query2)

if response1 and response2:
    print("\nResponse 1:")
    print(response1)

    print("\nResponse 2:")
    print(response2)