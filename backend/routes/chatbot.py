from fastapi import APIRouter
from pydantic import BaseModel
from ai_service import generate_ai

router=APIRouter()

class ChatInput(BaseModel):
    question:str

@router.post("/chat")

def chat(data:ChatInput):

    answer=generate_ai(data.question)

    return {"response":answer}