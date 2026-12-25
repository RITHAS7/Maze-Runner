"""Serve the Vite build at / and the existing FastAPI app at /api."""
import ast
import os
from pathlib import Path
import sys
from importlib import import_module

import uvicorn
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

ROOT = Path(__file__).resolve().parents[1]
BACKEND = ROOT / "backend"
sys.path[:0] = [str(ROOT), str(BACKEND)]


def find_target():
    override = os.getenv("MAZE_APP")
    if override:
        return override
    targets = []
    for file in BACKEND.glob("*.py"):
        tree = ast.parse(file.read_text(encoding="utf-8-sig"))
        for node in tree.body:
            if not isinstance(node, (ast.Assign, ast.AnnAssign)):
                continue
            value = node.value
            if not isinstance(value, ast.Call):
                continue
            func = value.func
            if getattr(func, "id", getattr(func, "attr", "")) != "FastAPI":
                continue
            target = node.targets[0] if isinstance(node, ast.Assign) else node.target
            if isinstance(target, ast.Name):
                targets.append(f"backend.{file.stem}:{target.id}")
    if len(targets) != 1:
        raise RuntimeError("Set MAZE_APP to your Uvicorn target, e.g. backend.main:app")
    return targets[0]


def create_app():
    target = find_target()
    module, attr = target.split(":", 1)
    api = getattr(import_module(module), attr)
    if not any(getattr(r, "path", "") == "/train" and "POST" in r.methods for r in api.routes):
        raise RuntimeError(f"{target} must expose POST /train for this frontend")
    print(f"Using {target} at /api")
    # Forward startup and shutdown to the existing API.
    from contextlib import asynccontextmanager

    @asynccontextmanager
    async def lifespan(_):
        async with api.router.lifespan_context(api) as state:
            yield state

    site = FastAPI(docs_url=None, redoc_url=None, openapi_url=None, lifespan=lifespan)

    @site.get("/healthz")
    async def health():
        return {"status": "ok"}

    site.mount("/api", api)
    site.mount("/", StaticFiles(directory=ROOT / "frontend/dist", html=True))
    return site


if __name__ == "__main__":
    uvicorn.run(create_app(), host="0.0.0.0", port=int(os.getenv("PORT", "10000")))
