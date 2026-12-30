const API_URL = "http://127.0.0.1:8000";

async function getQuestion() {
    const role = document.getElementById("role").value;
    const questionBox = document.getElementById("question");

    questionBox.textContent = "Generating question...";

    try {
        const response = await fetch(`${API_URL}/api/question`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({role: role})
        });

        const data = await response.json();
        questionBox.textContent = data.question;
    } catch (error) {
        questionBox.textContent = "Unable to connect to the backend.";
    }
}

async function evaluateAnswer() {
    const answer = document.getElementById("answer").value;
    const feedbackBox = document.getElementById("feedback");

    if (!answer.trim()) {
        feedbackBox.textContent = "Please enter your answer first.";
        return;
    }

    try {
        const response = await fetch(`${API_URL}/api/evaluate`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({answer: answer})
        });

        const data = await response.json();
        feedbackBox.textContent = data.feedback;
    } catch (error) {
        feedbackBox.textContent = "Unable to connect to the backend.";
    }
}
