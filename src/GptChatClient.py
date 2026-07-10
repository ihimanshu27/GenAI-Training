from azure.identity import DefaultAzureCredential
from azure.ai.projects import AIProjectClient
from openai import OpenAI

import dotenv;
import os;

dotenv.load_dotenv()
project_endpoint = os.getenv("PROJECT_ENDPOINT")

# Creating the AI Project Client Instance.
project_client = AIProjectClient(
    credential=DefaultAzureCredential,
    endpoint=project_endpoint
)

project_client.get_openai_client

#Open AI Client
openai_client = OpenAI(
    base_url="https://cloudai-day2-resource.openai.azure.com/openai/v1",
    api_key="AN8jz85PsfKGw4GxGwdVlxAxEWDHGg5khg0mS9i3W1RPupb0Yb6iJQQJ99CGACHYHv6XJ3w3AAAAACOGwBRl"
)

print(f"Chat Assistant: Hi! How can I help you. Tyep 'bye' to end the chat")
previousResponseID = None
while True:
    prompt = input("\n User: ")
    if prompt.lower() == 'bye':
        print("Chat Assistance: Goodbye! Signing Off:)")
        break
    response = openai_client.responses.create(model="gpt-5", input=prompt, previous_response_id=previousResponseID)
    previousResponseID = response.id
    print(f"Chat Assistance: {response.output_text}")