
import requests

url = "http://localhost:11434/api/chat"

data = {
    "model": "qwen2.5:3b",
    "messages": [
        {
            "role": "user",
            "content": "Ask me one beginner Python interview question."
        }
    ],
    "stream": False
}

response = requests.post(url, json=data)

result = response.json()

print("AI Interviewer:")
print(result["message"]["content"])
