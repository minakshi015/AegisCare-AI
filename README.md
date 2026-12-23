# 🧠 AegisCare AI — Multi-Agent Mental Healthcare Assistant

An AI-powered mental healthcare guidance platform that combines **Multi-Agent Architecture, Retrieval-Augmented Generation (RAG), and Google Gemini** to provide context-aware support across different user scenarios.

---

## 🌟 Overview

Traditional chatbot workflows may provide generic responses without sufficient context for different mental healthcare needs.

**AegisCare AI** addresses this by using three specialized AI agents coordinated through a central Orchestrator. It retrieves relevant information from reference documents and uses that context to generate more relevant responses.

> **Project Goal:** Provide accessible, context-aware mental healthcare guidance through an intelligent multi-agent system.

*Disclaimer: AegisCare AI is designed for informational guidance and emotional support. It does not provide medical diagnoses or replace professional mental healthcare.*

---

## ✨ Key Features

- **Multi-Agent System:** Three specialized agents handle different mental healthcare scenarios.
- **Intelligent Orchestration:** Routes user queries to the appropriate specialized agent.
- **RAG-Based Retrieval:** Retrieves relevant information from four categories of reference documents.
- **Context-Aware Generation:** Supplies retrieved information to Gemini for grounded responses.
- **REST API Integration:** Connects frontend and backend services through FastAPI.
- **Error Handling:** Handles API failures and rate-limit constraints.
- **Response Optimization:** Improves request processing through optimized routing and retrieval workflows.

---

## 🏗️ System Architecture

AegisCare AI follows an orchestrated multi-agent architecture in which the Orchestrator manages query classification and agent selection.

```mermaid
flowchart TD
    A([User Query]) --> B[Orchestrator]
    B --> C{Query Classification}

    C --> D[Wellness Guidance Agent]
    C --> E[Symptom Guidance Agent]
    C --> F[Risk Behavior Agent]

    D --> G[RAG Retrieval]
    E --> G
    F --> G

    G --> H[Relevant Reference Context]
    H --> I[Google Gemini LLM]
    I --> J[Context-Aware Response]
    J --> K([User])

    style B fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style G fill:#dcfce7,stroke:#16a34a,color:#14532d
    style I fill:#f3e8ff,stroke:#9333ea,color:#581c87
```

---

## 🤖 Specialized AI Agents

The platform uses three specialized agents, each designed for a different category of user queries.

| Agent | Functionality |
|---|---|
| **Wellness Guidance Agent** | Provides general emotional support and wellness guidance. |
| **Symptom Guidance Agent** | Handles mental-health symptom-related queries and provides informational guidance. |
| **Risk Behavior Agent** | Handles risk-related queries and provides appropriate safety-oriented guidance. |

### Orchestrator

The Orchestrator acts as the central decision-making component.

- Analyzes incoming user queries.
- Identifies the relevant query category.
- Selects the appropriate specialized agent.
- Coordinates the response-generation workflow.

---

## 🔍 Retrieval-Augmented Generation (RAG)

RAG enables AegisCare AI to retrieve relevant information from reference documents before generating responses.

### RAG Processing Pipeline

```mermaid
flowchart TD
    A[Four Categories of Reference Documents]
    --> B[Document Processing]
    --> C[Text Chunking]
    --> D[Embedding Generation]
    --> E[(Vector Database)]

    F[User Query] --> G[Query Embedding]
    G --> H[Similarity Search]
    E --> H

    H --> I[Relevant Document Chunks]
    I --> J[Context + User Query]
    J --> K[Google Gemini]
    K --> L[Generated Response]
```

### How It Works

1. **Document Processing:** Reference documents are collected and organized into four categories.
2. **Chunking:** Documents are divided into smaller text segments.
3. **Embedding Generation:** Each text segment is converted into a numerical vector representation.
4. **Vector Storage:** Embeddings and associated document information are stored in the vector database.
5. **Similarity Search:** The user's query is converted into an embedding to retrieve semantically relevant chunks.
6. **Contextual Generation:** Retrieved information is passed to Gemini to generate a context-aware response.

---

## 🛠️ Technology Stack

| Technology | Application |
|---|---|
| Python | Backend development and application logic |
| FastAPI | Backend REST API development |
| Google Gemini | LLM-based response generation |
| RAG | Contextual information retrieval |
| ChromaDB | Vector storage and similarity search |
| React + Vite | Frontend development |
| REST APIs | Frontend-backend communication |

---

## 🔄 Application Workflow

```mermaid
sequenceDiagram
    actor User
    participant API as FastAPI Backend
    participant O as Orchestrator
    participant A as Specialized Agent
    participant R as RAG / Vector Store
    participant G as Gemini LLM

    User->>API: Submit query
    API->>O: Forward query
    O->>O: Classify query
    O->>A: Route to selected agent
    A->>R: Retrieve relevant context
    R-->>A: Return relevant information
    A->>G: Submit query and context
    G-->>A: Generate response
    A-->>API: Return agent response
    API-->>User: Display response
```

---

## 🚀 Getting Started

### Prerequisites

- Python 3.10+
- Node.js and npm
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd <repository-name>
```

### 2. Backend Setup

```bash
cd aegis-backend

python -m venv venv
```

Activate the virtual environment.

**Windows:**
```bash
venv\Scripts\activate
```

**Linux/macOS:**
```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file and configure the required credentials:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Add any additional database credentials required by your implementation. Never commit secrets to GitHub.

### 4. Start the Backend

```bash
uvicorn main:app --reload
```

Access the FastAPI documentation:

`http://localhost:8000/docs`

### 5. Start the Frontend

Open another terminal:

```bash
cd aegis-frontend
npm install
npm run dev
```

Open the local URL displayed in your terminal.

---

## 🔮 Future Scope

- Introduce multilingual mental healthcare guidance.
- Enhance conversational memory and context retention.
- Expand specialized agents for additional user scenarios.
- Improve document retrieval and relevance ranking.
- Introduce response monitoring and evaluation.
- Strengthen privacy and secure data management.

---

## 🎯 Project Outcome

AegisCare AI demonstrates the integration of **multi-agent orchestration, LLM-based response generation, and RAG** to create a structured mental healthcare guidance platform.

The architecture separates responsibilities across specialized agents while using relevant reference information to support context-aware responses.

---

**Built with Python, FastAPI, Google Gemini, RAG, and React.**
