@echo off
REM Run FastAPI backend on Windows
uvicorn main:app --reload --host 0.0.0.0 --port 8000


