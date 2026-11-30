
const startBtn = document.getElementById("startBtn");
const beginBtn = document.getElementById("beginBtn");
const sendBtn = document.getElementById("sendBtn");

const interviewSection = document.getElementById("interview");
const chatArea = document.getElementById("chatArea");
const messagesDiv = document.getElementById("messages");
const answerInput = document.getElementById("answerInput");
const statusText = document.getElementById("status");

let history = [];

startBtn.addEventListener("click", () => {
    interviewSection.style.display = "block";
    interviewSection.scrollIntoView({ behavior: "smooth" });
});

function displayMessage(sender, message) {
    const paragraph = document.createElement("p");
    paragraph.textContent = sender + ": " + message;
    messagesDiv.appendChild(paragraph);
}

async function getAIResponse() {
    statusText.textContent = "AI is thinking...";

    try {
        const response = await fetch("/ask", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                domain: document.getElementById("domain").value,
                level: document.getElementById("level").value,
                history: history
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong");
        }

        history.push({
            role: "assistant",
            content: data.answer
        });

        displayMessage("AI Interviewer", data.answer);
        statusText.textContent = "";

    } catch (error) {
        statusText.textContent = error.message;
    }
}

beginBtn.addEventListener("click", async () => {
    history = [];
    messagesDiv.innerHTML = "";
    chatArea.style.display = "block";
    beginBtn.disabled = true;

    history.push({
        role: "user",
        content: "Start the interview. Ask me one question."
    });

    await getAIResponse();
    beginBtn.disabled = false;
});

sendBtn.addEventListener("click", async () => {
    const answer = answerInput.value.trim();

    if (!answer) return;

    displayMessage("You", answer);

    history.push({
        role: "user",
        content: answer
    });

    answerInput.value = "";
    sendBtn.disabled = true;

    await getAIResponse();

    sendBtn.disabled = false;
});

answerInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        sendBtn.click();
    }
});
