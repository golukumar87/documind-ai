# Run Commands

Use two separate PowerShell terminals: one for the backend and one for the frontend.

## Backend

From the project root:

```powershell
cd "C:\Users\Ravish Kumar\OneDrive\Desktop\lumina-rag-main\documind-ai"
uvicorn backend.main:app --reload --port 8000
```

Backend health check:

```text
http://localhost:8000/health
```

## Frontend

From the frontend folder:

```powershell
cd "C:\Users\Ravish Kumar\OneDrive\Desktop\lumina-rag-main\documind-ai\frontend"
npm.cmd run dev
```

Frontend app:

```text
http://localhost:3000
```

## Notes

- Start the backend first, then start the frontend.
- Keep both terminals open while using the app.
- The frontend uses `NEXT_PUBLIC_API_URL=http://localhost:8000` from `frontend\.env.local`.
