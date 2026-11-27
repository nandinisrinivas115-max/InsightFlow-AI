
import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")
MODEL = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")

if not API_KEY:
    raise ValueError("GEMINI_API_KEY is missing from .env")

client = genai.Client(api_key=API_KEY)


def ask_gemini(question: str, document_text: str):
    prompt = f"""
    You are InsightFlow AI, a business document intelligence assistant.

    Answer the user's question using ONLY the supplied document.

    If the answer is not present in the document, say:
    "This information was not found in the uploaded document."

    DOCUMENT:
    {document_text}

    USER QUESTION:
    {question}
    """

    response = client.models.generate_content(
        model=MODEL,
        contents=prompt
    )

    return response.text
