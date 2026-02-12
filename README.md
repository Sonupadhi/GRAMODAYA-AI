# 🌾 Gramodaya AI: Rural Intelligence Platform

**Gramodaya AI** is an integrated, AI-driven platform designed to bridge the digital divide for India's 60%+ rural population. It provides real-time agricultural insights, preventive healthcare screening, and multilingual assistance for government welfare schemes.

---

## 🚀 Key Features

- **📸 Crop Doctor:** AI-powered image recognition to detect crop diseases and suggest organic/chemical treatments.
- **🏥 Health Shield:** A simple, symptom-based AI diagnostic tool for early health risk assessment.
- **🏛️ Sarkaar Mitra:** A multilingual RAG (Retrieval-Augmented Generation) chatbot that simplifies complex government scheme eligibility.
- **🎙️ Voice-First Interface:** Integrated with Bhashini API for voice commands in regional Indian dialects.

---

## 📂 Project Structure

```
gramodaya-ai/
├── frontend/           # PWA-optimized HTML/JS (Mobile Responsive)
├── backend/            # FastAPI Intelligence Layer
├── models/             # Pre-trained .h5 and .pkl AI models
├── data/               # Localized knowledge base for schemes/diseases
└── scripts/            # Model training and data ingestion scripts
```

## 🛠️ Tech Stack
Frontend: Tailwind CSS, JavaScript (ES6+), PWA (Service Workers)
Backend: FastAPI (Python 3.9+)
AI/ML: TensorFlow (Image Processing), LangChain (Govt Scheme RAG)
Translation: Bhashini API (Indian Language Voice/Text)
Database: Supabase (Real-time and Offline-first)

## ⚡ Quick Start
1. Clone the Repository
```
git clone https://github.com
cd gramodaya-ai
```

2. Setup Backend
```
cd backend
pip install -r requirements.txt
python main.py
```

3. Launch Frontend
Simply open frontend/index.html in your browser or use a VS Code Live Server.

## 🌍 Social Impact Goal
Our goal is to reduce crop loss by 30% and increase government scheme penetration by 50% in target villages by providing intelligence in the user's native tongue.
