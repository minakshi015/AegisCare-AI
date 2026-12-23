# AegisCare AI — Multi-Agent Mental Healthcare Assistant

An AI-powered mental healthcare guidance platform that uses a multi-agent architecture and Retrieval-Augmented Generation (RAG) to provide context-aware wellness support and educational guidance.

AegisCare AI routes user queries to specialized agents based on their context, retrieves relevant information from reference documents, and generates responses using Google Gemini.

> **Disclaimer:** AegisCare AI is designed for mental health guidance and educational support. It does not provide medical diagnoses or replace professional mental healthcare.

---

## 1. Overview

Traditional mental healthcare information platforms often provide generic responses without considering the user's specific concerns.

AegisCare AI addresses this limitation through an intelligent multi-agent system. An Orchestrator analyzes incoming queries and directs them to one of three specialized agents. RAG retrieves relevant information from reference documents, helping the language model generate more context-aware responses.

### Key Features

- **Multi-Agent Architecture:** Three specialized agents handle different mental healthcare scenarios.
- **Intelligent Query Routing:** An Orchestrator classifies queries and selects the appropriate agent.
- **Retrieval-Augmented Generation:** Retrieves relevant information from reference documents to support responses.
- **Context-Aware Responses:** Integrates retrieved information with Google Gemini.
- **Backend API Integration:** FastAPI REST APIs connect the application's components.
- **Interactive Interface:** React-based frontend for user interaction.

---

## 2. System Architecture

The system follows a multi-agent workflow in which the Orchestrator manages query classification and agent selection.

```mermaid
flowchart TD
    A([User]) --> B[React Frontend]
    B --> C[FastAPI Backend]
    C --> D[Orchestrator]
    D --> E{Query Classification}

    E --> F[Wellness Guidance Agent]
    E --> G[Symptom Guidance Agent]
    E --> H[Risk Behavior Agent]

    F --> I[RAG Retrieval]
    G --> I
    H --> I

    I --> J[Relevant Reference Context]
    J --> K[Google Gemini]
    K --> L[Context-Aware Response]
    L --> B

    style D fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style I fill:#dcfce7,stroke:#16a34a,color:#14532d
    style K fill:#f3e8ff,stroke:#9333ea,color:#581c87
```

### Architecture Components

| Component | Responsibility |
|---|---|
| React Frontend | Provides the user interface and displays responses. |
| FastAPI Backend | Handles API requests and backend processing. |
| Orchestrator | Classifies queries and routes them to specialized agents. |
| Specialized Agents | Handle wellness, symptom-related and risk-behavior queries. |
| RAG Pipeline | Retrieves relevant information from reference documents. |
| Google Gemini | Generates responses using the available context. |

---

## 3. Specialized AI Agents

AegisCare AI uses three specialized agents to handle different categories of user queries.

| Agent | Purpose |
|---|---|
| Wellness Guidance Agent | Provides general wellness information, emotional support and healthy coping guidance. |
| Symptom Guidance Agent | Provides educational information about user-reported symptoms and related concerns. |
| Risk Behavior Agent | Handles queries involving potentially concerning or risky behavior and provides appropriate supportive guidance. |

### Agent Execution Workflow

```mermaid
flowchart TD
    A([Incoming Query]) --> B[Orchestrator]
    B --> C[Analyze Query]
    C --> D{Select Agent}

    D --> E[Wellness Agent]
    D --> F[Symptom Agent]
    D --> G[Risk Behavior Agent]

    E --> H[Generate Guidance]
    F --> H
    G --> H

    H --> I([Return Response])
```

The Orchestrator acts as the central decision-making component. It determines which specialized agent should process the query rather than sending every query through all three agents.

---

## 4. Retrieval-Augmented Generation (RAG)

RAG improves response relevance by retrieving information from reference documents before generating a response.

Instead of depending entirely on the language model's internal knowledge, the system uses retrieved reference context to support its response generation.

### RAG Pipeline

```mermaid
flowchart TD
    A[Reference Documents] --> B[Document Processing]
    B --> C[Text Chunking]
    C --> D[Embedding Generation]
    D --> E[(Vector Database)]

    F([User Query]) --> G[Query Embedding]
    G --> H[Similarity Search]
    E --> H

    H --> I[Relevant Information]
    I --> J[Context Preparation]
    J --> K[Google Gemini]
    K --> L([Generated Response])
```

### RAG Processing Steps

1. **Document Processing:** Reference documents are prepared for retrieval.
2. **Text Chunking:** Documents are divided into smaller text segments.
3. **Embedding Generation:** Text segments are converted into numerical vector representations.
4. **Vector Storage:** Generated embeddings are stored for retrieval.
5. **Query Processing:** The user's query is converted into an embedding.
6. **Similarity Search:** Relevant information is retrieved from the stored reference data.
7. **Context Integration:** Retrieved information is supplied to the language model.
8. **Response Generation:** Gemini generates a response using the available context.

---

## 5. End-to-End Application Workflow

```mermaid
sequenceDiagram
    actor User
    participant UI as React Frontend
    participant API as FastAPI Backend
    participant O as Orchestrator
    participant A as Specialized Agent
    participant R as RAG Pipeline
    participant LLM as Google Gemini

    User->>UI: Submit query
    UI->>API: Send API request
    API->>O: Process query
    O->>O: Classify query
    O->>A: Route to selected agent
    A->>R: Request relevant context
    R-->>A: Return retrieved information
    A->>LLM: Generate contextual response
    LLM-->>A: Return generated response
    A-->>API: Return agent response
    API-->>UI: API response
    UI-->>User: Display guidance
```

---

## 6. Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Backend Framework | FastAPI |
| Frontend | React, Vite |
| Large Language Model | Google Gemini |
| AI Architecture | Multi-Agent System |
| Retrieval Technique | Retrieval-Augmented Generation (RAG) |
| Vector Database | ChromaDB |
| API Communication | REST APIs |

---

## 7. Getting Started

### Prerequisites

Make sure the following are installed:

- Python 3.10+
- Node.js and npm
- Git
- Docker (if running the containerized application)
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/minakshi015/aegis-backend.git
```

> If the frontend is maintained in a separate repository, clone that repository as well.

### 2. Configure Environment Variables

Create a `.env` file in the backend directory and add:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Replace the placeholder with your own API key. Do not commit API keys or other secrets to GitHub.

### 3. Install Backend Dependencies

```bash
pip install -r requirements.txt
```

### 4. Start the Backend

Use the actual FastAPI application entry point configured in your repository. For example:

```bash
uvicorn main:app --reload
```

### 5. Start the Frontend

Navigate to the frontend directory and execute:

```bash
npm install
npm run dev
```

### 6. Access the Application

Open the local frontend URL displayed in your terminal.

> **Note:** The commands above are standard examples. Update repository URLs, directory names, environment variables and the FastAPI entry point to match your actual project configuration.

---

## 8. Future Scope

1. **Improved Agent Intelligence:** Enhance query classification and routing for more accurate agent selection.
2. **Expanded Knowledge Base:** Integrate additional verified mental healthcare reference resources.
3. **Multilingual Support:** Enable users to interact with the system in multiple languages.
4. **Conversation Context:** Improve continuity by maintaining relevant conversation history.
5. **Enhanced Risk Handling:** Strengthen safety-oriented responses and escalation guidance for concerning situations.
6. **Performance Optimization:** Improve retrieval efficiency, API response time and overall system scalability.

---

## 9. Project Outcome

AegisCare AI demonstrates how multi-agent architecture and Retrieval-Augmented Generation can be combined to build an intelligent mental healthcare guidance application.

By separating responsibilities across specialized agents, introducing an Orchestrator for query routing, and retrieving relevant reference information before response generation, the platform aims to provide more structured and context-aware user support.

---

## 10. Author

**Minakshi Ghodella**

Artificial Intelligence & Data Science

- GitHub: [github.com/minakshi015](https://github.com/minakshi015)
- LinkedIn: [linkedin.com/in/minakshighodella](https://www.linkedin.com/in/minakshighodella)

---

*Built as an academic project exploring multi-agent AI systems, Retrieval-Augmented Generation and intelligent application development.*
