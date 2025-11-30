# Multi-Modal RAG Chatbot

This is a full-stack application for chatting with your documents. It uses a Retrieval-Augmented Generation (RAG) system that can understand both text and images in PDF files.

The frontend is built with Next.js, and the backend is a Python application using the FastAPI framework.

## Features

*   Processes both text and images from PDF, DOCX, and TXT files.
*   Allows you to ask questions about your documents through a chat interface.
*   Separates the Next.js frontend from the Python FastAPI backend.
*   Processes files in the background so the application remains responsive.
*   Uses ChromaDB to store and retrieve text information locally.

## Tech Stack

### Frontend
*   Next.js
*   React
*   TypeScript
*   Tailwind CSS
*   Shadcn/ui
*   Axios

### Backend
*   Python 3.11
*   FastAPI
*   Uvicorn
*   ChromaDB
*   Google Generative AI
*   PyMuPDF & Pillow
*   Celery & Redis

## Project Structure

```
/
├── nextjs-app/                 # Frontend Next.js application
│   ├── src/
│   ├── public/
│   └── next.config.ts
├── python-ml-backend/          # Backend FastAPI application
│   ├── app/
│   ├── venv/
│   ├── requirements.txt
│   └── .env
└── Readme.md
```

## Getting Started

### Prerequisites

*   Node.js and npm
*   Python 3.10 or newer
*   A running Redis server
*   A Google API Key

### 1. Clone the Repository

```bash
git clone https://github.com/Saumya-28/RAGBasedChatBot.git
cd multi-modal-RAG
```

### 2. Backend Setup

Go to the backend directory, create a virtual environment, and install dependencies.

```bash
cd python-ml-backend
python -m venv venv
source venv/bin/activate
# On Windows, use: venv\Scripts\activate
pip install -r requirements.txt
```

Create a file named `.env` in the `python-ml-backend` directory. Add your Google API key to this file.

```env
GOOGLE_API_KEY="YOUR_API_KEY_HERE"
ANONYMIZED_TELEMETRY=false
```

Start the backend server and the background task worker in two separate terminals.

**Terminal 1: Start the API Server**
```bash
uvicorn app.main:app --host 0.0.0.0 --port 8001 --reload
```

**Terminal 2: Start the Task Worker**
```bash
celery -A app.tasks.celery_worker.celery_app worker --loglevel=info
```

The backend API will be running at http://localhost:8001.

### 3. Frontend Setup

Go to the frontend directory, install dependencies, and start the development server.

```bash
# Make sure you are in a new terminal from the project root
cd nextjs-app
npm install
```

Create a file named `.env` in the `nextjs-app` directory. This file tells the frontend the backend's address.

```env
NEXT_PUBLIC_PYTHON_API_URL=http://localhost:8001
```

Start the frontend server.

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 4. How to Use

1.  Select a PDF, DOCX, or TXT file to upload.
2.  Wait for the application to process the document.
3.  When the chat interface appears, ask questions about the document.
