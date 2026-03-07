from fastapi import APIRouter
from pydantic import BaseModel
from ai_service import generate_ai

router=APIRouter()

class BrandInput(BaseModel):
    idea:str

@router.post("/generate-brand")

def generate_brand(data:BrandInput):

    prompt=f"""
Startup idea: {data.idea}

Generate:

1 Brand name
2 Tagline
3 Brand story
4 Marketing description
5 5 hashtags
6 Brand color palette
"""

    result=generate_ai(prompt)

    return {"branding":result}