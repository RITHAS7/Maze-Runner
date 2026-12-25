
from pydantic import BaseModel, Field, model_validator


class MazeRequest(BaseModel):
    maze: list[list[int]]
    start: tuple[int, int]
    goal: tuple[int, int]


class TrainingRequest(MazeRequest):
    episodes: int = Field(
        default=2000, ge=1, le=10000
    )

    max_steps: int = Field(
        default=100, ge=1, le=1000
    )

    alpha: float = Field(
        default=0.1, gt=0, le=1
    )

    gamma: float = Field(
        default=0.9, ge=0, le=1
    )

    epsilon: float = Field(
        default=1.0, ge=0, le=1
    )

    epsilon_min: float = Field(
        default=0.05, ge=0, le=1
    )

    epsilon_decay: float = Field(
        default=0.995, gt=0, le=1
    )

    @model_validator(mode="after")
    def validate_training_parameters(self):
        if self.epsilon_min > self.epsilon:
            raise ValueError(
                "epsilon_min cannot exceed epsilon"
            )

        if self.episodes * self.max_steps > 1_000_000:
            raise ValueError(
                "Training workload is too large"
            )

        return self
