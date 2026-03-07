from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.branding import router as branding_router
from routes.logo import router as logo_router
from routes.chatbot import router as chatbot_router

app = FastAPI(title="BrandCraft AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(branding_router)
app.include_router(logo_router)
app.include_router(chatbot_router)

@app.get("/")
def home():
    return {"message":"BrandCraft AI Running"}