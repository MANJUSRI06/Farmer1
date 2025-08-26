from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests

app = FastAPI()

# Allow frontend (React/HTML) to access backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Replace with your OpenRouter API Key
OPENROUTER_API_KEY = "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"

class ChatRequest(BaseModel):
    message: str

@app.post("/chat")
async def chat(request: ChatRequest):
    try:
        headers = {
            "Authorization": f"Bearer {OPENROUTER_API_KEY}",
            "Content-Type": "application/json"
        }
        data = {
            "model": "openai/gpt-3.5-turbo",  # you can change to mistral, llama-3, etc.
            "messages": [
                {"role": "system", "content": "You are an agriculture assistant that explains crop cultivation, fertilizers, and diseases in simple words. Respond in the language of the question."},
                {"role": "user", "content": request.message}
            ]
        }
        response = requests.post("https://openrouter.ai/api/v1/chat/completions", headers=headers, json=data)
        response_json = response.json()
        
        # Extract reply safely
        reply = response_json.get("choices", [{}])[0].get("message", {}).get("content", "Sorry, no response.")
        
        return {"reply": reply}
    except Exception as e:
        return {"error": str(e)}

@app.get("/")
async def root():
    return {"message": "Backend is running ✅"}
