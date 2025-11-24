from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.chat import router as chat_router
import os

app = FastAPI()

# 允许前端访问
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

print("Loaded OPENAI_API_KEY =", os.getenv("OPENAI_API_KEY"))

app.include_router(chat_router, prefix="/api/chat")
