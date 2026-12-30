from fastapi import FastAPI
from pydantic import BaseModel
from backend.interview import generate_question
from backend.evaluation import evaluate_answer

app = FastAPI(title="AI Interview App")

class InterviewRequest(BaseModel):
    role: str

class AnswerRequest(BaseModel):
    answer: str

@app.get("/")
def home():
    return {"message": "Welcome to AI Interview App"}

@app.post("/api/question")
def get_question(data: InterviewRequest):
    return {"question": generate_question(data.role)}

@app.post("/api/evaluate")
def check_answer(data: AnswerRequest):
    return {"feedback": evaluate_answer(data.answer)}
