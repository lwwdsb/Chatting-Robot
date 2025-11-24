# FastAPI + Vue Chat Bot Demo

A simple chat bot demo built with FastAPI backend and Vue 3 frontend, integrating OpenAI API for intelligent conversations.

## Features

- OpenAI API integration (supports GPT-3.5/GPT-4)
- Real-time streaming chat experience
- Modern chat interface
- Separated frontend and backend architecture

## Tech Stack

### Backend
- **FastAPI** - Modern, fast Python web framework
- **OpenAI Python SDK** - OpenAI API integration
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation

### Frontend
- **Vue 3** - Progressive JavaScript framework
- **Vite** - Next-generation frontend build tool
- **Axios** - HTTP client
- **Server-Sent Events (SSE)** - Streaming data transmission

## Project Structure

```
FastAPI/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py         # FastAPI application entry
│   │   ├── models.py        # Data models
│   │   ├── chat.py          # Chat-related routes
│   │   └── config.py        # Configuration management
│   ├── requirements.txt     # Python dependencies
│   └── .env.example         # Environment variables example
├── frontend/                # Vue frontend
│   ├── src/
│   │   ├── components/
│   │   │   └── ChatWindow.vue
│   │   ├── services/
│   │   │   └── api.js       # API service
│   │   ├── App.vue
│   │   └── main.js
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Prerequisites

- Python 3.8+
- Node.js 16+
- OpenAI API Key

## Quick Start

### 1. Clone the Project

```bash
cd /Users/lww/Desktop/Projects/FastAPI
```

### 2. Backend Setup

#### Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

#### Configure Environment Variables

Copy `.env.example` and create a `.env` file:

```bash
cp .env.example .env
```

Edit the `.env` file and add your OpenAI API Key:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

#### Start Backend Server

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The backend service will start at `http://localhost:8000`.

API documentation is available at: `http://localhost:8000/docs`

### 3. Frontend Setup

#### Install Dependencies

```bash
cd frontend
npm install
```

#### Start Development Server

```bash
npm run dev
```

The frontend application will start at `http://localhost:5173`.

### 4. Usage

1. Make sure both backend and frontend services are running
2. Open `http://localhost:5173` in your browser
3. Type a message in the input box and press Enter to send
4. The AI will stream responses in real-time

## API Endpoints

### GET /api/chat/stream

Streaming chat endpoint (recommended)

**Query Parameters:**
- `text` (string, required) - The user's message

**Response:** Server-Sent Events (SSE) streaming data

**Example:**
```
GET /api/chat/stream?text=Hello
```

### POST /api/chat

Non-streaming chat endpoint (alternative)

**Request Body:**
```json
{
  "message": "Hello",
  "conversation_history": []
}
```

**Response:**
```json
{
  "message": "Hello! How can I help you?",
  "role": "assistant"
}
```

## Configuration

### Backend Configuration

The backend uses environment variables for configuration. Create a `.env` file in the `backend/` directory:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

### Frontend Configuration

The frontend API base URL can be configured in `vite.config.js` or through the environment variable `VITE_API_BASE_URL`.

## Development

### Backend Development

- Main code is located in the `backend/app/` directory
- Uses FastAPI's dependency injection and type hints
- Supports hot reload (with `--reload` parameter)

### Frontend Development

- Main code is located in the `frontend/src/` directory
- Uses Vue 3 Composition API
- Vite provides fast Hot Module Replacement (HMR)

## Troubleshooting

### 1. CORS Errors

Make sure the backend CORS configuration allows requests from the frontend origin. The current configuration allows all origins (`allow_origins=["*"]`).

### 2. OpenAI API Errors

- Check if the API Key is correct
- Verify your account has sufficient balance
- Check network connectivity

### 3. Streaming Response Not Working

- Ensure you're using the `/api/chat/stream` endpoint
- Check if the browser supports SSE
- Check the browser console for error messages

## License

MIT License

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

