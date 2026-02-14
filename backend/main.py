from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

# Data Models (Like character sheets)
class Task(BaseModel):
    title: str
    deadline: str

tasks = []

@app.get("/")
def home():
    return {"message": "System Online. Bot Ready."}

@app.post("/add-task")
def add_task(task: Task):
    tasks.append(task)
    return {"message": f"Task '{task.title}' added. Don't slack off."}

@app.get("/tasks")
def get_tasks():
    return tasks

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allows all connections (Dev mode only)
    allow_methods=["*"],
    allow_headers=["*"],
)