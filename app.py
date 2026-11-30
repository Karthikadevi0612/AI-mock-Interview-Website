
from flask import Flask, render_template, request, jsonify
import requests

app = Flask(__name__)

OLLAMA_URL = "http://localhost:11434/api/chat"
MODEL = "qwen2.5:3b"


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/ask", methods=["POST"])
def ask():
    data = request.json

    domain = data.get("domain", "Python")
    level = data.get("level", "Beginner")
    history = data.get("history", [])

    messages = [
        {
            "role": "system",
            "content": (
                "You are a professional technical interviewer. "
                f"The interview domain is {domain}. "
                f"The candidate's experience level is {level}. "
                "Ask only one question at a time. "
                "Wait for the candidate's answer. "
                "After each answer, give brief constructive feedback "
                "and then ask the next question."
            )
        }
    ]

    messages.extend(history)

    try:
        response = requests.post(
            OLLAMA_URL,
            json={
                "model": MODEL,
                "messages": messages,
                "stream": False
            },
            timeout=120
        )

        response.raise_for_status()
        answer = response.json()["message"]["content"]

        return jsonify({"answer": answer})

    except requests.exceptions.RequestException as error:
        return jsonify({
            "error": "Could not connect to Ollama. Make sure Ollama is running."
        }), 500


if __name__ == "__main__":
    app.run(debug=True)
