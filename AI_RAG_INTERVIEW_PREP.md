# AI, RAG, and DocuMind AI Interview Prep

This file explains the beginner basics a student should know before entering AI, RAG, and full-stack AI application interviews. It also includes interview questions and answers related to this project.

## 1. What Is This Project?

DocuMind AI is a full-stack AI application that lets users upload documents and ask questions about them.

Example:

```text
User uploads a PDF resume.
User asks: "What are the candidate's main skills?"
The app searches the PDF and answers based on the uploaded content.
```

This project uses RAG, which means the AI does not answer only from its general training knowledge. It first retrieves relevant information from the user's documents, then generates an answer using that information.

## 2. What Problem Does This Project Solve?

Normal AI chatbots may not know about your private PDFs, notes, reports, or company documents.

This project solves that problem by:

- Taking user documents.
- Breaking them into smaller searchable chunks.
- Storing those chunks in a vector database.
- Searching the right chunks when the user asks a question.
- Giving the chunks to an AI model so it can answer from the uploaded data.

In short:

```text
It turns documents into an AI-searchable knowledge base.
```

## 3. What Is AI?

AI stands for Artificial Intelligence.

It means building systems that can perform tasks that normally require human intelligence, such as:

- Understanding language.
- Answering questions.
- Summarizing text.
- Recognizing patterns.
- Making predictions.
- Generating text, images, or code.

In this project, AI is used for:

- Creating embeddings from text.
- Generating answers from retrieved context.

## 4. What Is Generative AI?

Generative AI is a type of AI that creates new content.

It can generate:

- Text
- Images
- Code
- Audio
- Video

In this project, Google Gemini is the generative AI model. It generates answers based on the user's question and retrieved document context.

## 5. What Is an LLM?

LLM stands for Large Language Model.

An LLM is an AI model trained on a large amount of text data. It can understand and generate human-like language.

Examples of LLMs:

- Gemini
- GPT
- Claude
- Llama
- Mistral

In this project, Gemini is used as the LLM.

## 6. What Is RAG?

RAG stands for Retrieval-Augmented Generation.

It has two main steps:

1. Retrieval

   Find relevant information from a knowledge base.

2. Generation

   Use an AI model to generate an answer using the retrieved information.

Simple flow:

```text
User question
  -> Search relevant document chunks
  -> Give chunks to AI model
  -> AI generates answer
```

## 7. Why Do We Need RAG?

RAG is useful because LLMs have limitations:

- They may not know private data.
- They may not know newly updated information.
- They may hallucinate.
- They may give answers without sources.

RAG helps by giving the model real context from your documents.

Benefits:

- More accurate answers.
- Answers based on uploaded documents.
- Can provide citations.
- No need to retrain the model.
- Easy to update knowledge by uploading new documents.

## 8. What Are Embeddings?

Embeddings are numbers that represent the meaning of text.

Example:

```text
"How to reset password?"
"How can I change my login credentials?"
```

These sentences are different, but their meaning is similar. Their embeddings will also be close.

In this project:

- Document chunks are converted into embeddings.
- User questions are converted into embeddings.
- Similar embeddings are matched using vector search.

## 9. What Is a Vector Database?

A vector database stores embeddings and can search similar embeddings quickly.

Normal database search:

```text
Search exact words.
```

Vector search:

```text
Search meaning.
```

This project uses Supabase with pgvector for vector search.

## 10. What Is Chunking?

Chunking means splitting a large document into smaller pieces.

Why?

Because large PDFs or documents cannot be sent fully to the AI model every time. Smaller chunks are easier to embed, search, and use as context.

Example:

```text
Large PDF
  -> Chunk 1
  -> Chunk 2
  -> Chunk 3
```

This project uses recursive character splitting with overlap.

## 11. What Is Chunk Overlap?

Chunk overlap means some text is repeated between nearby chunks.

Example:

```text
Chunk 1: lines 1-100
Chunk 2: lines 80-180
```

Why overlap is useful:

- It preserves context between chunks.
- It avoids losing meaning at chunk boundaries.
- It improves retrieval quality.

## 12. What Is Reranking?

Vector search gives possible relevant chunks, but the first results are not always the best.

Reranking means sorting those retrieved chunks again using a more accurate model.

In this project:

- Supabase retrieves candidate chunks.
- FlashRank reranks them.
- The best chunks go to Gemini.

## 13. What Are Citations?

Citations show where the answer came from.

Example:

```text
The candidate has experience in React and FastAPI. [1]
```

The citation helps the user trust the answer because it points back to source content.

## 14. Project Architecture

This project has three main parts:

```text
Frontend -> Backend -> External services/database
```

### Frontend

Built with Next.js and React.

Responsibilities:

- Login page.
- Dashboard UI.
- Chat interface.
- Knowledge base upload.
- Display answers and citations.

### Backend

Built with FastAPI.

Responsibilities:

- Receive uploaded files.
- Extract text from PDFs.
- Chunk documents.
- Generate embeddings.
- Save data to Supabase.
- Retrieve relevant chunks.
- Call Gemini for final answers.

### Database and Services

Used services:

- Supabase for auth, database, chat history, and vector search.
- Gemini for embeddings and answer generation.
- FlashRank for reranking.

## 15. Project Data Flow

### Document Upload Flow

```text
User uploads PDF
  -> Frontend sends file to backend
  -> Backend extracts text
  -> Text is split into chunks
  -> Gemini creates embeddings
  -> Supabase stores chunks and embeddings
```

### Question Answering Flow

```text
User asks question
  -> Backend embeds the question
  -> Supabase finds similar chunks
  -> FlashRank reranks chunks
  -> Gemini receives best chunks
  -> Gemini generates answer
  -> Answer is shown in chat UI
```

## 16. Important Files In This Project

```text
frontend/app/dashboard/page.tsx
Main dashboard page.

frontend/components/ChatInterface.tsx
Chat UI and question submission.

frontend/components/IngestInterface.tsx
Knowledge base upload UI.

frontend/components/ChatSidebar.tsx
Chat history sidebar.

frontend/lib/api.ts
Frontend API helper.

backend/main.py
FastAPI routes.

backend/file_processor.py
PDF and text extraction.

backend/rag_pipeline.py
Core RAG logic.

backend/gemini_service.py
Gemini embeddings and response generation.

backend/auth.py
Authentication helper.

backend/chat_history.py
Chat and message database operations.
```

## 17. Beginner Concepts To Know Before Interview

You should understand:

- What AI is.
- What generative AI is.
- What an LLM is.
- What RAG is.
- What embeddings are.
- What vector search is.
- Why chunking is needed.
- What a vector database is.
- What an API is.
- What frontend and backend mean.
- What authentication means.
- What environment variables are.
- What hallucination means.
- What citations are.
- How data flows in your project.

## 18. Interview Questions And Answers

### Q1. What is DocuMind AI?

DocuMind AI is a full-stack RAG-based document question-answering application. Users can upload PDFs, text files, markdown files, or website URLs, and then ask questions about that content. The system retrieves relevant document chunks and uses Gemini to generate answers.

### Q2. What is RAG?

RAG stands for Retrieval-Augmented Generation. It retrieves relevant information from a knowledge base and then uses an AI model to generate an answer using that retrieved context.

### Q3. Why did you use RAG in this project?

RAG allows the AI to answer from user-uploaded documents instead of only relying on the model's general training data. It improves accuracy, supports private knowledge, and allows answers with citations.

### Q4. What is the difference between normal chatbot and RAG chatbot?

A normal chatbot answers from its trained knowledge. A RAG chatbot first searches an external knowledge base, retrieves relevant content, and then answers using that content.

### Q5. What are embeddings?

Embeddings are numerical representations of text meaning. Similar texts have similar embeddings. They are used to search documents by meaning instead of exact keywords.

### Q6. Why do we split documents into chunks?

Large documents are too big to search and send to an AI model directly. Chunking breaks them into smaller pieces, making embedding, retrieval, and answer generation more efficient.

### Q7. What is chunk overlap?

Chunk overlap repeats some text between chunks to preserve context. This helps avoid losing important meaning at chunk boundaries.

### Q8. What is vector search?

Vector search compares embeddings and finds the most semantically similar text chunks. It searches by meaning instead of exact words.

### Q9. What is pgvector?

pgvector is a PostgreSQL extension that stores and searches vector embeddings. Supabase uses PostgreSQL, so pgvector enables vector search inside Supabase.

### Q10. What is Supabase used for in this project?

Supabase is used for authentication, database storage, chat history, document storage, and vector search using pgvector.

### Q11. What is Gemini used for?

Gemini is used for generating embeddings and generating final answers from the retrieved document context.

### Q12. What is FlashRank used for?

FlashRank is used to rerank retrieved document chunks. It improves the quality of context before sending it to Gemini.

### Q13. What happens when a user uploads a PDF?

The frontend sends the PDF to the backend. The backend extracts text using pypdf, splits the text into chunks, creates embeddings using Gemini, and stores the chunks in Supabase with metadata and user id.

### Q14. What happens when a user asks a question?

The backend embeds the question, searches Supabase for similar document chunks, reranks the results with FlashRank, sends the best context to Gemini, saves the chat messages, and returns the answer to the frontend.

### Q15. What is FastAPI?

FastAPI is a Python web framework used to build APIs. In this project, it provides routes like `/ingest`, `/chat`, `/chats`, and `/health`.

### Q16. What is Next.js?

Next.js is a React framework used to build the frontend. In this project, it handles the landing page, login page, dashboard, chat UI, and knowledge base UI.

### Q17. What is an API?

An API is a way for two software systems to communicate. Here, the frontend calls backend APIs to upload documents, ask questions, and load chat history.

### Q18. What is authentication?

Authentication verifies who the user is. This project uses Supabase Auth and sends a JWT token from the frontend to the backend.

### Q19. What is JWT?

JWT stands for JSON Web Token. It is a token used to prove that a user is logged in. The frontend sends it in the Authorization header.

### Q20. Why do we need user id in document records?

The user id links each document chunk to its owner. This prevents one user from accessing another user's documents.

### Q21. What is Row Level Security?

Row Level Security is a database security feature that restricts which rows a user can access. In this project, it helps ensure users only access their own data.

### Q22. What is hallucination in AI?

Hallucination means the AI gives an answer that sounds correct but is not actually true. RAG reduces hallucination by giving the model relevant source context.

### Q23. Does RAG completely remove hallucination?

No. RAG reduces hallucination but does not fully remove it. The model can still misunderstand context or generate incorrect answers, so citations and careful prompts are important.

### Q24. What is the purpose of citations?

Citations show the source content used for an answer. They help users verify the response.

### Q25. Why not send the whole PDF to Gemini directly?

Large PDFs may exceed context limits and cost more. Searching only relevant chunks is faster, cheaper, and usually more accurate.

### Q26. What is semantic search?

Semantic search means searching by meaning. It can find relevant results even if the exact words are different.

### Q27. What is the role of `backend/rag_pipeline.py`?

It contains the core RAG logic: ingesting documents, retrieving relevant chunks, reranking them, and generating answers.

### Q28. What is the role of `backend/file_processor.py`?

It extracts text from uploaded PDFs, TXT files, and markdown files.

### Q29. What is the role of `frontend/components/IngestInterface.tsx`?

It provides the UI for adding content to the knowledge base, including text, files, and URLs.

### Q30. What is the role of `frontend/components/ChatInterface.tsx`?

It provides the chat UI where users ask questions and receive AI answers.

### Q31. What is the role of `frontend/components/ChatSidebar.tsx`?

It displays chat history, allows selecting previous chats, creating a new chat, deleting chats, and opening the knowledge base.

### Q32. What is the role of `.env` files?

Environment files store configuration values such as API keys, Supabase URL, and backend API URL. They should not be shared publicly.

### Q33. Why should API keys not be pushed to GitHub?

API keys are secrets. If exposed, others can misuse your account, consume your quota, access data, or create security risks.

### Q34. What does `Backend API is offline` mean?

It means the frontend could not connect to the backend URL, usually `http://localhost:8000`. The backend may not be running, may be on another port, or the URL may be wrong.

### Q35. How do you check if the backend is running?

Open:

```text
http://localhost:8000/health
```

If it returns `{"status":"ok"}`, the backend is running.

### Q36. How do you run the backend?

```powershell
cd "C:\Users\Ravish Kumar\OneDrive\Desktop\lumina-rag-main\documind-ai"
uvicorn backend.main:app --reload --port 8000
```

### Q37. How do you run the frontend?

```powershell
cd "C:\Users\Ravish Kumar\OneDrive\Desktop\lumina-rag-main\documind-ai\frontend"
npm.cmd run dev
```

### Q38. What are the limitations of this project?

Possible limitations:

- Depends on internet access for Gemini and Supabase.
- PDF text extraction may fail for scanned image PDFs.
- Retrieval quality depends on chunking and embeddings.
- Large documents may take time to ingest.
- API keys and environment setup must be correct.

### Q39. How can this project be improved?

Possible improvements:

- Add OCR for scanned PDFs.
- Add streaming responses.
- Add better document management.
- Add file deletion from knowledge base.
- Add admin dashboard.
- Add local embedding model support.
- Add better error handling and retry logic.
- Add tests for backend and frontend.

### Q40. Explain this project in 30 seconds.

DocuMind AI is a RAG-based document chat application. Users upload PDFs, text, or web pages. The backend extracts and chunks the content, creates embeddings using Gemini, and stores them in Supabase with pgvector. When the user asks a question, the system retrieves relevant chunks, reranks them with FlashRank, and sends the best context to Gemini to generate an answer with citations.

## 19. Short Interview Pitch

You can say:

```text
I built DocuMind AI, a full-stack RAG application where users can upload documents and ask questions about them. The frontend is built with Next.js, and the backend uses FastAPI. The system extracts text from files, chunks it, creates embeddings using Gemini, stores them in Supabase pgvector, retrieves relevant chunks for each question, reranks them using FlashRank, and generates final answers with Gemini. It also includes authentication, chat history, citations, and a knowledge base upload interface.
```

## 20. One-Line Summary

```text
DocuMind AI is a RAG-powered AI assistant that lets users chat with their own documents.
```
