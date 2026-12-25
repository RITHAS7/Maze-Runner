
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .schemas import MazeRequest, TrainingRequest
from .validation import validate_maze
from .engine import run_experiment


app = FastAPI(
    title="Maze Runner API",
    description="Interactive Q-learning playground",
    version="2.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:4173",
        "http://127.0.0.1:4173",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"]
)


@app.get("/")
def health_check():
    return {
        "status": "running",
        "message": "Maze Runner API is ready!"
    }


@app.post("/validate")
def validate(request: MazeRequest):
    try:
        validate_maze(
            request.maze,
            request.start,
            request.goal
        )

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    return {
        "valid": True,
        "solvable": True
    }


@app.post("/train")
def train(request: TrainingRequest):
    try:
        validate_maze(
            request.maze,
            request.start,
            request.goal
        )

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    results = run_experiment(
        **request.model_dump()
    )

    return results
