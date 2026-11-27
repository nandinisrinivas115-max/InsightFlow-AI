

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from uuid import uuid4

from document_processor import extract_pdf_text
from ai_engine import ask_gemini, summarize_document

app = FastAPI(
    title="InsightFlow AI",
    description="AI-powered Business Document Intelligence Platform",
    version="1.0.0"
)


from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from uuid import uuid4

from document_processor import extract_pdf_text
from ai_engine import ask_gemini, summarize_document


app = FastAPI(
    title="InsightFlow AI",
    description="AI-powered Business Document Intelligence Platform",
    version="1.0.0"
)


# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://insight-flow-ai-beige-rho.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Temporary document storage
documents = {}


# Request Models
class QuestionRequest(BaseModel):
    document_id: str
    question: str


class SummaryRequest(BaseModel):
    document_id: str


# Home Route
@app.get("/")
def home():
    return {
        "message": "Welcome to InsightFlow AI!",
        "status": "Backend is running"
    }


# Health Check
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "InsightFlow AI"
    }


# Upload PDF
@app.post("/upload-pdf")
async def upload_pdf(file: UploadFile = File(...)):

    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Please upload a PDF file."
        )

    file_bytes = await file.read()

    if len(file_bytes) > 10 * 1024 * 1024:
        raise HTTPException(
            status_code=413,
            detail="PDF must be smaller than 10 MB."
        )

    if not file_bytes.startswith(b"%PDF-"):
        raise HTTPException(
            status_code=400,
            detail="The uploaded file is not a valid PDF."
        )

    try:
        pages = extract_pdf_text(file_bytes)

        full_text = "\n\n".join(
            f"Page {page['page']}:\n{page['text']}"
            for page in pages
        )

        if not full_text.strip():
            raise HTTPException(
                status_code=400,
                detail="No readable text found in this PDF."
            )

        document_id = str(uuid4())
        documents[document_id] = full_text

        return {
            "document_id": document_id,
            "filename": file.filename,
            "total_pages": len(pages),
            "total_characters": len(full_text),
            "message": "PDF uploaded and processed successfully!"
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Could not process this PDF."
        )


# Ask Questions About PDF
@app.post("/ask")
def ask_question(request: QuestionRequest):

    document_text = documents.get(request.document_id)

    if document_text is None:
        raise HTTPException(
            status_code=404,
            detail="Document not found. Please upload the PDF again."
        )

    if not request.question.strip():
        raise HTTPException(
            status_code=400,
            detail="Please enter a question."
        )

    try:
        answer = ask_gemini(
            request.question,
            document_text
        )

        return {
            "question": request.question,
            "answer": answer
        }

    except Exception:
        raise HTTPException(
            status_code=502,
            detail="AI service is temporarily unavailable. Please try again."
        )


# Summarize PDF
@app.post("/summarize")
def summarize(request: SummaryRequest):

    document_text = documents.get(request.document_id)

    if document_text is None:
        raise HTTPException(
            status_code=404,
            detail="Document not found. Please upload the PDF again."
        )

    try:
        summary = summarize_document(document_text)

        return {
            "document_id": request.document_id,
            "summary": summary
        }

    except Exception:
        raise HTTPException(
            status_code=502,
            detail="AI summarization service is temporarily unavailable."
        )
