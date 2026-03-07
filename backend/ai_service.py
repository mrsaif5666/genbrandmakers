import requests

GROQ_API_KEY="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"

def generate_ai(prompt):

    url="https://api.groq.com/openai/v1/chat/completions"

    headers={
        "Authorization":f"Bearer {GROQ_API_KEY}",
        "Content-Type":"application/json"
    }

    data={
        "model":"llama-3.3-70b-versatile",
        "messages":[{"role":"user","content":prompt}]
    }

    response=requests.post(url,headers=headers,json=data)

    return response.json()["choices"][0]["message"]["content"]