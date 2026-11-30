# IntelliPrep AI – AI Mock Interview Assistant

**Practice Smarter. Interview Better.**

IntelliPrep AI is an AI-powered mock interview assistant designed to help students and job seekers prepare for technical interviews. It uses a locally running AI model to ask interview questions, interact with candidates, and provide feedback on their answers.

## Features

- AI-powered mock interviews.
- Multiple interview domains: Python, Java, SQL, Web Development, and Data Structures.
- Different experience levels: Beginner, Intermediate, and Advanced.
- Interactive chat-based interview experience.
- AI-generated responses and feedback.
- Local AI integration using Ollama.

## Technologies Used

- HTML – Website structure
- CSS – Website styling
- JavaScript – Frontend interactions
- Python – Backend development
- Flask – Web framework
- Ollama – Local AI integration
- Qwen 2.5 (3B) – AI language model

## Project Structure

IntelliPrep-AI/
- static/
  - css/
    - style.css
  - js/
    - script.js
- templates/
  - index.html
- app.py
- test_ollama.py
- .gitignore
- README.md

## Installation and Setup

**1. Clone the repository**

git clone https://github.com/YOUR-USERNAME/IntelliPrep-AI.git

**2. Navigate to the project folder**

cd IntelliPrep-AI

**3. Install dependencies**

pip install flask requests

**4. Install Ollama**

Download Ollama from:
https://ollama.com/download

**5. Download the AI model**

ollama pull qwen2.5:3b

**6. Run the application**

python app.py

**7. Open in your browser**

http://127.0.0.1:5000

Make sure Ollama is running before starting an interview.

## How It Works

1. The user opens the IntelliPrep AI website.
2. Selects an interview domain.
3. Chooses an experience level.
4. Starts the mock interview.
5. Ollama processes the conversation using the Qwen model.
6. The AI interviewer asks questions and responds to the candidate's answers.

## Project Objective

The main objective of IntelliPrep AI is to make technical interview preparation more accessible and interactive by providing students with an AI-powered practice environment.

## Future Enhancements

- User registration and login.
- Student dashboard.
- Interview history tracking.
- AI-based performance evaluation.
- Detailed interview reports.
- Database integration.
- Voice-based mock interviews.

## Developer

Karthika Devi

B.Tech – Information Technology

Interested in AI, UI/UX Design and Web Development.

## Project Status

Currently under development. More features and improvements will be added in future updates.

⭐ If you find this project interesting, consider giving it a star!
