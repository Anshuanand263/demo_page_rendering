from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
import os

app = FastAPI()

# Allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_FOLDER = "uploads"


@app.get("/")
def home():
    return {"message": "Backend Running"}


@app.get("/ask")
def ask_question():

    return {
        "answer": "Transformers use self-attention to compute relationships between words.",

        "sources": [
            {
                "pdf": "sample3.pdf",
                "page": 10,
                "text": "Self-attention computes relationships between different positions in a sequence."
            },
            {
                "pdf": "sample.pdf",
                "page": 8,
                "text": "Additional GPUs let the evolution layer explore proportionally more hyper-parameter space, not merely accumulate more environment steps."
            }
        ]
    }


@app.get("/pdf/{filename}")
def get_pdf(filename: str):

    path = os.path.join(UPLOAD_FOLDER, filename)

    return FileResponse(
        path,
        media_type="application/pdf",
        filename=filename
    )