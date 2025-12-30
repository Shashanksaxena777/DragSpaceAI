# DragSpaceAI (VectorShift Frontend) Pipeline Builder

This is the frontend for the VectorShift technical assessment.  
It provides a **visual, drag-and-drop pipeline builder** similar to tools like n8n.

## ✨ Features
- Drag & drop nodes (Input, Text, LLM, HTTP, Delay, Merge, etc.)
- Connect nodes visually using edges
- Modern UI with MUI (dark theme)
- Collapsible vertical toolbar
- Delete nodes and connections
- Submit pipeline for backend validation
- Animated submit button & toast notifications

## 🛠 Tech Stack
- React
- React Flow
- Zustand (state management)
- MUI (Material UI)

## 🚀 Run Locally
- Make sure you have Node.js installed
- Make sure you have npm installed
- Make sure you have a backend server running at http://localhost:8000

```bash
cd frontend
npm install
npm run start
```