import requests
import base64
from fastapi import APIRouter

router = APIRouter()

HF_TOKEN = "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"

@router.post("/generate-logo")
async def generate_logo(data: dict):

    brand = data["brand"]
    style = data["style"]

    prompt = f"{brand} logo design, {style} style, modern vector logo"

    API_URL = "https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-dev"

    headers = {
        "Authorization": f"Bearer {HF_TOKEN}"
    }

    logos = []

    for i in range(6):

        response = requests.post(
            API_URL,
            headers=headers,
            json={"inputs": prompt}
        )

        image_bytes = response.content

        img_base64 = base64.b64encode(image_bytes).decode("utf-8")

        logos.append(img_base64)

    return {"logos": logos}