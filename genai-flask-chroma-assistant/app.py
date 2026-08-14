from flask import Flask, render_template, request
from utils.embeddings import get_embedding
from utils.chroma_db import search_documents
from utils.prompt import build_prompt
from utils.llm import generate_answer

app = Flask(__name__)

@app.route("/", methods=["GET", "POST"])
def home():
    question = ""
    context = []
    distances = []
    answer = []

    if request.method == "POST":
        question = request.form["question"]
        query_embedding = get_embedding(question)
        results = search_documents(query_embedding)
        context = results["documents"][0]
        distances = results["distances"][0]
        combined_context = "\n".join(context)
        prompt = build_prompt(combined_context, question)
        answer = generate_answer(prompt)
    return render_template(
        "index.html",
        question=question,
        context=context,
        distances=distances,
        answer=answer
    )

if __name__ == "__main__":
    app.run(debug=True)