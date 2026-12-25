
import json

from backend.engine import run_experiment

maze = [
    [0, 0, 1, 0, 0],
    [1, 0, 1, 0, 1],
    [0, 0, 0, 0, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 0, 0, 0]
]

results = run_experiment(
    maze=maze,
    start=[0, 0],
    goal=[4, 4]
)

print("Reached goal:", results["reached_goal"])
print("Steps:", results["steps"])
print("Reward:", results["total_reward"])
print("Success rate:", results["success_rate"])
print("Training time:", results["training_time"])

print("\nAvailable result keys:")
print(list(results.keys()))

json_data = json.dumps(results, allow_nan=False)

print("\nJSON serialization successful!")
print("JSON size:", len(json_data), "characters")
