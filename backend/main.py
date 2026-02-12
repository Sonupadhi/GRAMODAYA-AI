from fastapi import FastAPI, UploadFile, File
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

app = FastAPI(title="Gramodaya AI Core")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

# 1. CROP DISEASE DETECTION ENDPOINT
@app.post("/diagnose-crop")
async def diagnose_crop(file: UploadFile = File(...)):
    # In production: Load a pre-trained Model (e.g., TensorFlow/PyTorch)
    # prediction = model.predict(process(file))

    return {
        "crop": "Paddy (Rice)",
        "issue": "Bacterial Leaf Blight",
        "organic_fix": "Spray fresh cow dung slurry (20g/L)",
        "chemical_fix": "Streptocycline (0.1g/L)",
        "confidence": 0.92
    }

# 2. MULTILINGUAL SCHEME ASSISTANT (Sarkaar Mitra)
class Query(BaseModel):
    text: str
    language: str

@app.post("/ask-scheme")
async def ask_scheme(data: Query):
    # Integration point for Bhashini (Translation) and OpenAI/Llama (RAG)
    # logic: search_database(data.text) -> generate_response()

    responses = {
        "hi": "प्रधानमंत्री किसान योजना के तहत आपको सालाना ₹6000 मिलते हैं।",
        "en": "Under PM-Kisan, you receive ₹6000 annually in three installments."
    }

    return {"reply": responses.get(data.language, "Information coming soon.")}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
