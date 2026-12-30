from fastapi import FastAPI

app = FastAPI(title="AI Interview App")

@app.get("/")
def home():
    return {"message": "Welcome to AI Interview App"}
  
