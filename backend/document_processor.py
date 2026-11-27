
from io import BytesIO
from pypdf import PdfReader


def extract_pdf_text(file_bytes: bytes):
    pdf = PdfReader(BytesIO(file_bytes))

    if pdf.is_encrypted:
        raise ValueError("Password-protected PDFs are not supported yet.")

    extracted_pages = []

    for page_number, page in enumerate(pdf.pages, start=1):
        text = page.extract_text() or ""

        extracted_pages.append({
            "page": page_number,
            "text": text
        })

    return extracted_pages
