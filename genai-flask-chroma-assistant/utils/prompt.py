def build_prompt(context, question):
    prompt = f"""
You are an expert AI Assistant.

Answer the user's question ONLY using the provided context.

If the answer is not present in the context reply:
"I don't have enough information to answer that."

Context:
{context}

Question:
{question}

Answer:
"""
    return prompt