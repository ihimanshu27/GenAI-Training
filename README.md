# GenAI Training

A practical training workspace covering data science, machine learning, deep learning, generative AI, agentic AI, cloud AI, LangGraph, and software development lifecycle exercises.

The repository is organized as a learning portfolio: notebooks and datasets are kept alongside small Python, Flask, JavaScript, and Java projects so that concepts can be explored and then applied in working examples.

## What I Worked On

- Python programming and notebook-based experimentation
- Data analysis, preprocessing, visualization, and exploratory data analysis
- Regression and classification workflows
- Deep learning model training for tabular, image, text, and spam-related problems
- Generative AI concepts and LLM application patterns
- Prompt construction and context-grounded responses
- Retrieval-augmented generation (RAG)
- Vector search and semantic embeddings
- Agents, tools, memory, structured output, and web/document retrieval
- LangChain and LangGraph workflows
- Azure AI and OpenAI integrations
- Flask-based AI application development
- Streamlit-based experimentation
- HTML, CSS, and JavaScript browser applications
- Java exercises and software development lifecycle practices
- Automated testing with Node.js

## Technologies

### Languages and runtimes

- Python
- Java
- JavaScript
- HTML and CSS
- Jupyter Notebook
- Node.js

### Data science and machine learning

- NumPy, pandas, SciPy, and scikit-learn
- Matplotlib and notebook-based analysis
- PyTorch and Transformers
- Sentence Transformers and Hugging Face models
- Model training, evaluation, prediction, and saved-model workflows

### Generative AI and LLMs

- Azure Identity and Azure AI Projects
- OpenAI APIs
- Anthropic and Claude integrations through LangChain
- LangChain, LangChain Core, and LangChain Community
- LangChain Experimental agents and tools
- LangGraph
- Prompt engineering and structured responses with Pydantic
- Tokenization with `tiktoken`

### RAG, search, and data access

- ChromaDB, including persistent collections
- FAISS vector search
- Embedding generation with `sentence-transformers`
- Document loading and parsing with `unstructured`, `pypdf`, BeautifulSoup, and lxml
- Redis for memory and caching exercises
- DuckDuckGo Search and Wikipedia tools

### Applications and development tools

- Flask and Jinja templates
- Streamlit
- REST-style HTTP requests with `requests`
- Environment configuration with `python-dotenv`
- Node.js built-in test runner
- Git and GitHub

## Repository Tour

### Core notebooks and datasets

- `Day_1.ipynb`, `Day_5.ipynb`, `Day_6.ipynb`, and `Day_7.ipynb`: core training notebooks
- `Assignment_Set1.ipynb` through `Assignment_Set9.ipynb`: assignment practice
- `Dataset Glossary.txt`: notes and definitions for the datasets
- CSV files in the repository root: datasets for analysis and machine learning exercises
- `hello.py`: introductory Python practice

### `Agentic_AI/`

Agentic AI exercises and notebooks covering the difference between generative AI and agentic AI, first-agent construction, tools, retrieval, memory, and related LangChain patterns.

- `AgenticAI_Day2.ipynb`
- `Exercise_01_GenAI_vs_AgenticAI.ipynb`
- `Exercise_02_Building_Your_First_Agent.ipynb`
- `Exercise1.py`, `Exercise2.py`, and `Bonus.py`
- `requirements.txt`: agent, retrieval, document, embedding, and Streamlit dependencies

### `Deep_Learning/`

Deep learning and applied prediction exercises, including:

- Titanic classification
- Car price prediction
- Loan approval prediction
- Spam prediction
- Saved-model and prediction workflows

The folder includes class notebooks, assignment notebooks, and the corresponding CSV training and test data.

### `genai-flask-chroma-assistant/`

A Flask question-answering assistant built around a small local knowledge base.

The request flow is:

1. Convert the question into an embedding with Sentence Transformers.
2. Search the persistent ChromaDB collection for relevant knowledge chunks.
3. Build a context-grounded prompt.
4. Send the prompt to a configurable LLM endpoint.
5. Render the answer, retrieved context, and distances in the Flask template.

Important files:

- `app.py`: Flask web application
- `load_data.py`: loads `knowledge.txt` into ChromaDB
- `utils/embeddings.py`: Sentence Transformers embedding model
- `utils/chroma_db.py`: persistent ChromaDB client and search
- `utils/prompt.py`: context-grounded prompt construction
- `utils/llm.py`: configurable HTTP LLM call
- `templates/index.html`: web interface
- `static/style.css`: interface styling

### `LangGraph/`

LangGraph day-one and hands-on notebooks for graph-based agent workflows and orchestration.

### `CloudAI/`

Cloud AI hands-on material, including Azure AI Projects, Azure Identity, and OpenAI integration examples. The nested `Day_2 Handson SS/GenAI-Training/` directory contains its own training material and dependency manifest.

### `SDLC/`

Software development lifecycle and application-building exercises:

- SDLC notebooks and hands-on work
- Java lab exercises
- A calculator lab with Node.js tests
- Number guessing game
- Tic-tac-toe game
- HTML, CSS, and JavaScript practice

## Dataset Catalog

The repository includes datasets used across the notebooks and assignments:

- `advertising_spend.csv`: advertising and sales analysis
- `House_Rent_Dataset.csv`: housing rent prediction
- `delhi_2bhk_2bath_furnished_top10.csv`: Delhi housing/rent examples
- `loan_default_dataset.csv`: loan default analysis and prediction
- `Salaries.csv`: salary analysis
- `student_data.csv`: student data analysis and prediction exercises
- `titanic.csv`: Titanic survival classification
- `Housing-Rent-Prediction-Result.txt`: output from a housing prediction exercise

## Getting Started

### 1. Create and activate a virtual environment

From the repository root in PowerShell:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

On macOS or Linux:

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 2. Install the core dependencies

```bash
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

For agentic AI notebooks:

```bash
python -m pip install -r Agentic_AI/requirements.txt
```

For the Flask assistant:

```bash
python -m pip install -r genai-flask-chroma-assistant/requirements.txt
```

### 3. Open the notebooks

Start Jupyter from the repository root:

```bash
jupyter notebook
```

Select the `.venv` interpreter as the notebook kernel and run the notebooks in the order that matches the training day or assignment set.

## Running the Flask RAG Assistant

From the assistant directory:

```bash
cd genai-flask-chroma-assistant
python load_data.py
python app.py
```

Open `http://127.0.0.1:5000` in a browser.

The assistant expects an environment file named `.env` with values similar to:

```dotenv
ANTHROPIC_API_KEY=your_api_key
LLM_ENDPOINT=https://your-llm-endpoint.example/v1/messages
LLM_MODEL=your_model_name
```

Use the endpoint and payload format required by the selected provider. Do not commit API keys or other secrets. The local `chroma_db/` directory is generated data and can be rebuilt with `load_data.py`.

## Running the Node.js Calculator Tests

The calculator lab contains a `package.json` with a Node.js test script:

```bash
cd "SDLC/Day2(Lab_3)_Handson"
npm test
```

The other SDLC browser exercises can be opened through their `index.html` files.

## Working Practices

- Keep credentials in `.env` files or environment variables; never place secrets in notebooks or source files.
- Run notebooks with the intended virtual environment selected as the kernel.
- Treat generated vector stores and caches as rebuildable artifacts.
- Keep datasets close to the notebook or project that uses them so exercises remain reproducible.
- Use the assignment output files as references for checking notebook and script results.

## Repository Status

This repository is a personal training portfolio and is intentionally organized by subject and training day. Individual folders may contain their own requirements, notebooks, datasets, or application setup instructions.
