from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from openai import OpenAI
import os

router = APIRouter()

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


def stream_chat(text: str):
    """OpenAI SSE 流输出"""
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": text}],
        stream=True,
    )

    for chunk in response:
        if chunk.choices and chunk.choices[0].delta.content:
            yield f"data: {chunk.choices[0].delta.content}\n\n"

    yield "data: [DONE]\n\n"


@router.get("/stream")
async def stream(text: str):
    """
    SSE 推送接口
    """
    return StreamingResponse(
        stream_chat(text),
        media_type="text/event-stream",
    )
