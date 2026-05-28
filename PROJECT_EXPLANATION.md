# DocuMind AI Project Explanation

## What This Project Is

DocuMind AI is a document question-answering application. It lets a user upload knowledge sources such as PDFs, text, markdown files, pasted text, or website URLs, then ask questions about that uploaded knowledge.

Instead of only using a general AI model's built-in knowledge, the app first searches your own uploaded documents and gives the AI the most relevant parts as context. This makes answers more specific to your data.

In simple words:

```text
Upload documents -> Store them as searchable knowledge -> Ask questions -> Get answers from your documents
```

## What RAG Means

RAG stands for Retrieval-Augmented Generation.

It combines two ideas:

1. Retrieval

   The system searches a knowledge base and finds the most relevant document chunks for the user's question.

2. Generation

   The AI model uses those retrieved chunks to generate a final answer.

Without RAG, an AI model answers mostly from what it already learned during training. With RAG, the model can answer using your own latest documents, PDFs, notes, and data.

Example:

```text
Question:
What are the main points in my uploaded PDF?

RAG process:
1. Convert the question into an embedding.
2. Search similar document chunks in Supabase.
3. Rerank the best chunks.
4. Send those chunks to Gemini.
5. Gemini writes an answer using that context.
```

## Why RAG Is Useful

RAG is useful because it:

- Lets AI answer from private or custom documents.
- Reduces hallucination by giving the model real context.
- Allows citations and source references.
- Avoids retraining the AI model for every new document.
- Works with changing information because new files can be ingested anytime.

## Main Features

- User login and authentication using Supabase.
- Upload PDFs, TXT, and MD files.
- Paste raw text into the knowledge base.
- Ingest web pages by URL.
- Store document chunks in Supabase with vector embeddings.
- Ask questions in a chat interface.
- Save chat history.
- Show citations for retrieved sources.
- Display backend API status in the dashboard.

## Technology Stack

### Frontend

The frontend is built with:

- Next.js 16
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React icons
- Supabase client authentication

The frontend handles:

- Login page
- Dashboard page
- Chat UI
- Knowledge base upload UI
- Sidebar chat history
- API calls to the backend

Important frontend files:

```text
frontend/app/page.tsx                 Landing page
frontend/app/login/page.tsx           Login/signup page
frontend/app/dashboard/page.tsx       Main dashboard
frontend/components/ChatInterface.tsx Chat screen
frontend/components/ChatSidebar.tsx   Chat history sidebar
frontend/components/IngestInterface.tsx Knowledge base upload UI
frontend/lib/api.ts                   Shared API fetch helper
frontend/lib/supabase.ts              Supabase browser client
```

### Backend

The backend is built with:

- FastAPI
- Python
- Supabase Python client
- Google Gemini API
- FlashRank reranker
- pypdf for PDF text extraction

The backend handles:

- API routes
- Authentication token checking
- PDF/text extraction
- Document chunking
- Embedding generation
- Saving chunks to Supabase
- Vector search
- Reranking
- Gemini answer generation
- Chat history storage

Important backend files:

```text
backend/main.py             FastAPI routes
backend/auth.py             User authentication helper
backend/file_processor.py   PDF/TXT/MD text extraction
backend/rag_pipeline.py     Ingestion, retrieval, reranking, answering
backend/gemini_service.py   Gemini embedding and text generation
backend/chat_history.py     Chat and message database operations
backend/supabase_client.py  Supabase client setup
backend/utils.py            Text chunking helper
backend/scraper.py          URL scraping helper
```

## How The Ingestion Flow Works

Ingestion means adding content into the knowledge base.

When a user uploads a PDF or adds text:

1. Frontend sends the file/text to the backend.
2. Backend checks the user's auth token.
3. Backend extracts text from the PDF or file.
4. Text is split into smaller chunks.
5. Each chunk is sent to Gemini to create an embedding.
6. Each chunk, its metadata, user id, and embedding are saved in Supabase.

Flow:

```text
PDF/Text/URL
  -> FastAPI /ingest
  -> Extract text
  -> Split into chunks
  -> Gemini embedding
  -> Supabase documents table
```

## What Are Embeddings?

Embeddings are numerical representations of text.

The app converts each document chunk into a list of numbers. Text with similar meaning gets similar numbers. This allows the database to search by meaning instead of only exact words.

Example:

```text
"How to reset password?"
"Steps for changing login credentials"
```

These sentences use different words, but their embeddings may be close because their meanings are related.

## What Is Vector Search?

Vector search finds text chunks whose embeddings are closest to the question embedding.

In this project, Supabase uses pgvector to store and search embeddings.

When the user asks a question:

1. The question is converted into an embedding.
2. Supabase compares it with document embeddings.
3. The closest chunks are returned.

## What Is Reranking?

The first vector search may return many possible matches. Reranking sorts those matches again using a more precise model.

This project uses FlashRank with a TinyBERT model to rerank retrieved chunks. This helps the app choose better context before asking Gemini to answer.

Flow:

```text
Vector search returns top candidates
  -> FlashRank reranks them
  -> Best chunks are sent to Gemini
```

## How The Chat Flow Works

When a user asks a question:

1. Frontend sends the question to `POST /chat`.
2. Backend checks the auth token.
3. If needed, backend creates a new chat record.
4. User message is saved.
5. Question is embedded using Gemini.
6. Supabase searches for matching document chunks.
7. FlashRank reranks the chunks.
8. Gemini receives the best chunks and the question.
9. Gemini generates an answer.
10. Assistant message is saved.
11. Frontend displays the answer and citations.

Flow:

```text
User question
  -> /chat
  -> Embed question
  -> Supabase vector search
  -> FlashRank reranking
  -> Gemini answer
  -> Save message
  -> Show answer in UI
```

## Main API Endpoints

```text
GET  /health
Checks whether the backend is running.

POST /ingest
Adds text, PDF, TXT, or MD content to the knowledge base.

POST /ingest/url
Scrapes a web page and adds it to the knowledge base.

POST /chat
Asks a question using RAG.

GET /chats
Loads the user's chat history.

GET /chats/{chat_id}/messages
Loads messages for a selected chat.

DELETE /chats/{chat_id}
Deletes a chat.
```

## Database Tables

The project uses Supabase. Main tables include:

```text
documents
Stores document chunks, embeddings, source metadata, and user id.

chats
Stores chat sessions.

messages
Stores user and assistant messages for each chat.
```

Supabase Row Level Security is used so users should only access their own documents and chats.

## Environment Variables

### Backend `.env`

```env
GEMINI_API_KEY=your_gemini_api_key
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_supabase_service_role_key
```

### Frontend `.env.local`

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## How To Run The Project

Use two terminals.

Backend:

```powershell
cd "C:\Users\Ravish Kumar\OneDrive\Desktop\lumina-rag-main\documind-ai"
uvicorn backend.main:app --reload --port 8000
```

Frontend:

```powershell
cd "C:\Users\Ravish Kumar\OneDrive\Desktop\lumina-rag-main\documind-ai\frontend"
npm.cmd run dev
```

Open:

```text
http://localhost:3000
```

Backend health check:

```text
http://localhost:8000/health
```

## Common Errors

### Backend API is offline

This means the frontend could not connect to the backend at:

```text
http://localhost:8000
```

Fix:

- Start the backend with uvicorn.
- Make sure it is running on port 8000.
- Check `frontend/.env.local`.

### getaddrinfo failed

This is usually a DNS or incorrect URL problem.

Possible causes:

- Wrong Supabase URL.
- No internet connection.
- Network blocking Supabase or Gemini.
- Typo in backend `.env`.

### string indices must be integers, not 'str'

This happened because the backend expected a user object like:

```python
{"id": "...", "token": "..."}
```

but received only a string. The auth helper should always return the same object shape.

### Failed to fetch

This usually means the browser could not reach the backend API.

Possible causes:

- Backend is not running.
- Wrong `NEXT_PUBLIC_API_URL`.
- CORS issue.
- Browser auth session expired.

## Short Summary

DocuMind AI is a full-stack RAG application. The frontend lets users upload documents and chat with their knowledge base. The backend extracts text, creates embeddings, stores them in Supabase, retrieves relevant chunks using vector search, reranks them with FlashRank, and asks Gemini to generate grounded answers.

In one line:

```text
DocuMind AI turns your documents into an AI-searchable knowledge base.
```
