# InsightFlow AI

**AI-Powered Business Document Intelligence Platform**

InsightFlow AI is an AI-powered document analysis application that allows users to upload PDF documents, generate structured summaries, and ask questions about their document content using Google's Gemini AI.

## Features

- **PDF Upload:** Upload PDF documents for analysis.
- **AI-Powered Q&A:** Ask questions and receive answers based on the uploaded document.
- **Automatic Summarization:** Generate structured summaries of documents.
- **Document Analysis:** Extract and process PDF text.
- **Interactive Dashboard:** Simple and user-friendly React interface.

## Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| FastAPI | Backend API |
| React.js | Frontend |
| Vite | Frontend development |
| Google Gemini API | AI-powered analysis |
| PyPDF | PDF text extraction |
| Git & GitHub | Version control |

## Project Structure

```text
InsightFlow-AI/
│
├── backend/
│   ├── main.py
│   ├── ai_engine.py
│   ├── document_processor.py
│   ├── .env
│   └── venv/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── index.html
│
└── .gitignore
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/nandinisrinivas115-max/InsightFlow-AI.git
cd InsightFlow-AI
```

### 2. Set up the backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install fastapi uvicorn python-multipart python-dotenv google-genai pypdf
```

Create a `.env` file inside the backend folder:

```env
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
```

Replace the placeholder with your own Gemini API key. Never upload this file to GitHub.

Start the backend:

```bash
uvicorn main:app --reload
```

Backend runs at:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 3. Set up the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## How It Works

1. Upload a PDF document.
2. The backend extracts text from the PDF.
3. Gemini AI processes the extracted content.
4. Generate an AI-powered document summary.
5. Ask questions and receive document-based answers.

## Current Limitations

- Supports PDF documents only.
- Maximum upload size is 10 MB.
- Scanned PDFs requiring OCR are not supported.
- Uploaded documents are stored temporarily in backend memory.

## Future Improvements

- Support for multiple document formats.
- OCR support for scanned PDFs.
- Multiple document analysis.
- Downloadable PDF summaries.
- Persistent document storage.

## Author

**Nandini**

BCA Student | Aspiring AI Engineer

---

*InsightFlow AI — Making document analysis smarter with Artificial Intelligence.*
