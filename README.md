# VectorShift Backend – Pipeline Analyzer

This is a simple FastAPI backend used to analyze pipelines created in the frontend.

## ✨ Features
- Accepts pipeline nodes & edges
- Counts total nodes and edges
- Checks whether the pipeline is a **Directed Acyclic Graph (DAG)**
- CORS-enabled for frontend integration

## 🛠 Tech Stack
- Python
- FastAPI
- Uvicorn

## 🚀 Run Locally
- Make sure you have Python installed
- Make sure you have pip installed

```bash
cd backend
pip install fastapi uvicorn
uvicorn main:app --reload
```

